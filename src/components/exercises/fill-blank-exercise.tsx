"use client";

import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useSound } from "@/providers/sound-provider";
import { Check, X, ChevronDown } from "lucide-react";
import type { ExerciseComponentProps } from "@/types/exercises";

interface BlankConfig {
  index: number;
  options: string[];
  label: string;
}

export function FillBlankExercise({
  exercise,
  onComplete,
  isCompleted,
}: ExerciseComponentProps) {
  const { playSound } = useSound();
  const [checked, setChecked] = useState(false);

  const blanks: BlankConfig[] = useMemo(
    () =>
      exercise.test_cases_json.map((tc) => ({
        index: parseInt(tc.input, 10),
        options: tc.expected_output.split(",").map((o) => o.trim()),
        label: tc.description ?? `Blank ${parseInt(tc.input, 10) + 1}`,
      })),
    [exercise.test_cases_json]
  );

  const correctAnswers: string[] = useMemo(
    () => exercise.solution_code.split(",").map((a) => a.trim()),
    [exercise.solution_code]
  );

  const [answers, setAnswers] = useState<Record<number, string>>(() => {
    const init: Record<number, string> = {};
    blanks.forEach((b) => {
      init[b.index] = "";
    });
    return init;
  });

  const blankResults: Record<number, boolean> = useMemo(() => {
    if (!checked) return {};
    const results: Record<number, boolean> = {};
    blanks.forEach((b) => {
      results[b.index] = answers[b.index] === correctAnswers[b.index];
    });
    return results;
  }, [checked, blanks, answers, correctAnswers]);

  const allCorrect = useMemo(
    () => checked && Object.values(blankResults).every(Boolean),
    [checked, blankResults]
  );

  const allFilled = useMemo(
    () => blanks.every((b) => answers[b.index] !== ""),
    [blanks, answers]
  );

  const handleChange = useCallback(
    (index: number, value: string) => {
      if (checked || isCompleted) return;
      playSound("click");
      setAnswers((prev) => ({ ...prev, [index]: value }));
    },
    [checked, isCompleted, playSound]
  );

  const handleCheck = () => {
    if (!allFilled || checked || isCompleted) return;

    playSound("submit");
    setChecked(true);

    const isAllCorrect = blanks.every(
      (b) => answers[b.index] === correctAnswers[b.index]
    );

    setTimeout(() => {
      playSound(isAllCorrect ? "success" : "error");
    }, 400);

    if (isAllCorrect) {
      setTimeout(() => onComplete(true), 1400);
    }
  };

  const handleRetry = () => {
    setChecked(false);
    setAnswers(() => {
      const init: Record<number, string> = {};
      blanks.forEach((b) => {
        init[b.index] = "";
      });
      return init;
    });
  };

  // Split starter_code text around ___ markers
  const textSegments = useMemo(() => {
    const parts = exercise.starter_code.split("___");
    return parts;
  }, [exercise.starter_code]);

  // Get correct answers for completed state
  const completedAnswers: Record<number, string> = useMemo(() => {
    if (!isCompleted) return {};
    const result: Record<number, string> = {};
    blanks.forEach((b) => {
      result[b.index] = correctAnswers[b.index];
    });
    return result;
  }, [isCompleted, blanks, correctAnswers]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Code text with inline dropdowns */}
      <motion.div
        className="
          bg-card border-2 border-muted rounded-2xl p-6 mb-6
          font-body text-base leading-relaxed text-foreground
          shadow-sm
        "
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
      >
        <pre className="whitespace-pre-wrap font-mono text-sm sm:text-base">
          {textSegments.map((segment, i) => (
            <span key={i}>
              {segment}
              {i < textSegments.length - 1 && (
                <InlineDropdown
                  blankIndex={i}
                  blanks={blanks}
                  value={
                    isCompleted
                      ? completedAnswers[i] ?? ""
                      : answers[i] ?? ""
                  }
                  onChange={handleChange}
                  checked={checked}
                  isCorrect={blankResults[i]}
                  disabled={checked || isCompleted}
                />
              )}
            </span>
          ))}
        </pre>
      </motion.div>

      {/* Check / Retry button */}
      <motion.div
        className="flex justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {!checked && !isCompleted && (
          <motion.button
            type="button"
            whileHover={allFilled ? { scale: 1.04 } : undefined}
            whileTap={allFilled ? { scale: 0.96 } : undefined}
            onClick={handleCheck}
            disabled={!allFilled}
            className={`
              px-8 py-3 rounded-xl font-display font-bold text-base
              transition-all duration-200
              ${
                allFilled
                  ? "bg-primary text-primary-foreground shadow-md hover:shadow-lg cursor-pointer"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              }
            `}
          >
            Check Answer
          </motion.button>
        )}

        {checked && !allCorrect && !isCompleted && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleRetry}
            className="
              px-8 py-3 rounded-xl font-display font-bold text-base
              bg-secondary text-secondary-foreground shadow-md
              hover:shadow-lg cursor-pointer transition-shadow
            "
          >
            Try Again
          </motion.button>
        )}
      </motion.div>

      {/* Feedback */}
      <AnimatePresence>
        {checked && !isCompleted && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6 text-center"
          >
            {allCorrect ? (
              <p className="font-display font-bold text-success text-lg">
                Perfect! All blanks filled correctly!
              </p>
            ) : (
              <p className="font-display font-bold text-destructive text-lg">
                Some answers need fixing &mdash; check the red ones!
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Inline dropdown sub-component ---------- */

interface InlineDropdownProps {
  blankIndex: number;
  blanks: BlankConfig[];
  value: string;
  onChange: (index: number, value: string) => void;
  checked: boolean;
  isCorrect?: boolean;
  disabled: boolean;
}

function InlineDropdown({
  blankIndex,
  blanks,
  value,
  onChange,
  checked,
  isCorrect,
  disabled,
}: InlineDropdownProps) {
  const blank = blanks.find((b) => b.index === blankIndex);
  if (!blank) return <span className="text-muted-foreground">___</span>;

  const borderColor = checked
    ? isCorrect
      ? "border-success ring-2 ring-success/30"
      : "border-destructive ring-2 ring-destructive/30"
    : value
    ? "border-primary/50"
    : "border-muted-foreground/40";

  return (
    <span className="relative inline-flex items-center mx-1 align-baseline">
      <select
        value={value}
        onChange={(e) => onChange(blankIndex, e.target.value)}
        disabled={disabled}
        className={`
          appearance-none inline-block
          min-w-[6rem] px-3 py-1.5 pr-7
          rounded-lg border-2 ${borderColor}
          bg-card text-foreground
          font-mono text-sm font-semibold
          transition-all duration-200
          cursor-pointer disabled:cursor-default
          focus:outline-none focus:ring-2 focus:ring-primary/40
        `}
      >
        <option value="" disabled>
          pick...
        </option>
        {blank.options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>

      {/* Dropdown chevron */}
      {!checked && (
        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
      )}

      {/* Result icon */}
      {checked && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -right-5 top-1/2 -translate-y-1/2"
        >
          {isCorrect ? (
            <Check className="w-4 h-4 text-success" />
          ) : (
            <X className="w-4 h-4 text-destructive" />
          )}
        </motion.span>
      )}
    </span>
  );
}
