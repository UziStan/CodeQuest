"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";
import { MultipleChoiceExercise } from "./multiple-choice-exercise";
import { DragDropExercise } from "./drag-drop-exercise";
import { FillBlankExercise } from "./fill-blank-exercise";
import { PatternMatchExercise } from "./pattern-match-exercise";
import type { ExerciseComponentProps } from "@/types/exercises";
import type { ExerciseType } from "@/types/database";

const CodeExercise = dynamic(
  () => import("./code-exercise").then((m) => m.CodeExercise),
  { loading: () => <Skeleton className="h-96" /> },
);

export function isCodeExercise(type: ExerciseType): boolean {
  return type === "build_scratch" || type === "fix_bug";
}

export function ExerciseRenderer(props: ExerciseComponentProps) {
  switch (props.exercise.type) {
    case "multiple_choice":
      return <MultipleChoiceExercise {...props} />;
    case "drag_drop":
      return <DragDropExercise {...props} />;
    case "sequence_order":
      return <DragDropExercise {...props} variant="numbered" />;
    case "fill_blank":
      return <FillBlankExercise {...props} />;
    case "pattern_match":
      return <PatternMatchExercise {...props} />;
    case "build_scratch":
    case "fix_bug":
      return <CodeExercise {...props} />;
    default:
      return <CodeExercise {...props} />;
  }
}
