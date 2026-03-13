import type { TestCase } from "@/types/database";
import type { ExecutionResult } from "@/lib/sandbox/executor";

export interface ValidationResult {
  passed: boolean;
  score: number; // 0-100
  failedTests: { test: TestCase; actual: string }[];
}

export function validateExercise(
  result: ExecutionResult,
  testCases: TestCase[]
): ValidationResult {
  if (result.error) {
    return { passed: false, score: 0, failedTests: [] };
  }

  if (testCases.length === 0) {
    return { passed: true, score: 100, failedTests: [] };
  }

  const output = result.output.trim();
  const failedTests: { test: TestCase; actual: string }[] = [];
  let passedCount = 0;

  for (const test of testCases) {
    const expected = test.expected_output.trim();

    // Wildcard match — any non-empty output
    if (expected === "*") {
      if (output.length > 0) {
        passedCount++;
      } else {
        failedTests.push({ test, actual: output });
      }
      continue;
    }

    // Exact match
    if (output === expected) {
      passedCount++;
    } else {
      failedTests.push({ test, actual: output });
    }
  }

  const score = Math.round((passedCount / testCases.length) * 100);
  return {
    passed: passedCount === testCases.length,
    score,
    failedTests,
  };
}
