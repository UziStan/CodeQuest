"use client";

import { useEffect, useState, useCallback } from "react";
import { useSound } from "@/providers/sound-provider";
import { useSandbox } from "@/hooks/use-sandbox";
import { CodeEditor } from "@/components/editor/code-editor";
import { OutputPanel } from "@/components/editor/output-panel";
import { ExerciseControls } from "@/components/editor/exercise-controls";
import type { ExerciseComponentProps } from "@/types/exercises";

export function CodeExercise({
  exercise,
  onComplete,
  isCompleted,
}: ExerciseComponentProps) {
  const { playSound } = useSound();
  const { output, error, isRunning, executionTime, runCode, reset } =
    useSandbox();
  const [code, setCode] = useState(exercise.starter_code);

  // Reset state when the exercise changes
  useEffect(() => {
    setCode(exercise.starter_code);
    reset();
  }, [exercise.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleRun = useCallback(async () => {
    await runCode(code, "javascript");
  }, [code, runCode]);

  const handleSubmit = useCallback(async () => {
    const result = await runCode(code, "javascript");

    const testCases = exercise.test_cases_json;
    let passed = false;

    if (testCases.length > 0) {
      const firstTest = testCases[0];
      if (firstTest.expected_output === "*") {
        passed = result.output.trim().length > 0 && !result.error;
      } else {
        passed =
          result.output.trim() === firstTest.expected_output.trim() &&
          !result.error;
      }
    }

    if (passed) {
      playSound("success");
      onComplete(true);
    } else {
      playSound("error");
    }
  }, [code, exercise.test_cases_json, runCode, playSound, onComplete]);

  const handleReset = useCallback(() => {
    setCode(exercise.starter_code);
    reset();
  }, [exercise.starter_code, reset]);

  return (
    <div className="space-y-4">
      <CodeEditor
        value={code}
        onChange={setCode}
        language="javascript"
        readOnly={isCompleted}
        height="280px"
      />

      <div className="flex items-center justify-between">
        <ExerciseControls
          onRun={handleRun}
          onSubmit={handleSubmit}
          onReset={handleReset}
          isRunning={isRunning}
          canSubmit={code.trim().length > 0}
        />
      </div>

      <OutputPanel
        output={output}
        error={error}
        isRunning={isRunning}
        executionTime={executionTime}
      />
    </div>
  );
}
