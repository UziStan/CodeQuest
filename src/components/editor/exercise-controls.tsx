"use client";

import { Button } from "@/components/ui/button";
import { Play, Send, RotateCcw } from "lucide-react";

interface ExerciseControlsProps {
  onRun: () => void;
  onSubmit: () => void;
  onReset: () => void;
  isRunning: boolean;
  canSubmit: boolean;
}

export function ExerciseControls({
  onRun,
  onSubmit,
  onReset,
  isRunning,
  canSubmit,
}: ExerciseControlsProps) {
  return (
    <div className="flex items-center gap-3">
      <Button
        variant="outline"
        size="md"
        onClick={onReset}
        disabled={isRunning}
      >
        <RotateCcw className="w-4 h-4" />
        Reset
      </Button>

      <Button
        variant="secondary"
        size="md"
        onClick={onRun}
        isLoading={isRunning}
      >
        <Play className="w-4 h-4" />
        Run
      </Button>

      <Button
        variant="primary"
        size="md"
        onClick={onSubmit}
        disabled={!canSubmit || isRunning}
      >
        <Send className="w-4 h-4" />
        Submit
      </Button>
    </div>
  );
}
