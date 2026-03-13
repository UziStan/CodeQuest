"use client";

import { useState, useCallback } from "react";
import { executeCode, type ExecutionResult } from "@/lib/sandbox/executor";

export function useSandbox() {
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [executionTime, setExecutionTime] = useState(0);

  const runCode = useCallback(async (code: string, language: string): Promise<ExecutionResult> => {
    setIsRunning(true);
    setError(null);

    try {
      const result = await executeCode(code, language);
      setOutput(result.output);
      setError(result.error);
      setExecutionTime(result.executionTime);
      return result;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Execution failed";
      setError(errorMsg);
      return { output: "", error: errorMsg, executionTime: 0 };
    } finally {
      setIsRunning(false);
    }
  }, []);

  const reset = useCallback(() => {
    setOutput("");
    setError(null);
    setExecutionTime(0);
  }, []);

  return { output, error, isRunning, executionTime, runCode, reset };
}
