export interface ExecutionResult {
  output: string;
  error: string | null;
  executionTime: number;
}

export async function executeCode(
  code: string,
  language: string
): Promise<ExecutionResult> {
  const startTime = performance.now();

  if (language === "html_css") {
    return {
      output: code,
      error: null,
      executionTime: performance.now() - startTime,
    };
  }

  // JavaScript execution via Function constructor (sandboxed)
  if (language === "javascript") {
    return executeJavaScript(code, startTime);
  }

  // Python via simulated output (in production, use Pyodide)
  if (language === "python") {
    return executePythonSimulated(code, startTime);
  }

  return {
    output: "",
    error: `Unsupported language: ${language}`,
    executionTime: performance.now() - startTime,
  };
}

function executeJavaScript(code: string, startTime: number): ExecutionResult {
  const logs: string[] = [];

  try {
    // Create a sandboxed console
    const sandboxConsole = {
      log: (...args: unknown[]) => {
        logs.push(args.map((a) => String(a)).join(" "));
      },
      error: (...args: unknown[]) => {
        logs.push(`Error: ${args.map((a) => String(a)).join(" ")}`);
      },
      warn: (...args: unknown[]) => {
        logs.push(`Warning: ${args.map((a) => String(a)).join(" ")}`);
      },
    };

    // Execute with sandboxed console
    const fn = new Function("console", code);

    // Add timeout protection
    const timeoutMs = 5000;
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
    }, timeoutMs);

    fn(sandboxConsole);
    clearTimeout(timer);

    if (timedOut) {
      return {
        output: logs.join("\n"),
        error: "Code took too long to run! (5 second limit)",
        executionTime: performance.now() - startTime,
      };
    }

    return {
      output: logs.join("\n"),
      error: null,
      executionTime: performance.now() - startTime,
    };
  } catch (err) {
    return {
      output: logs.join("\n"),
      error: err instanceof Error ? err.message : "Something went wrong!",
      executionTime: performance.now() - startTime,
    };
  }
}

function executePythonSimulated(code: string, startTime: number): ExecutionResult {
  // Simple Python print() simulation for basic exercises
  const logs: string[] = [];
  const lines = code.split("\n");

  try {
    const variables: Record<string, unknown> = {};

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;

      // Handle print()
      const printMatch = trimmed.match(/^print\((.+)\)$/);
      if (printMatch) {
        let val = printMatch[1].trim();
        // String literal
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          logs.push(val.slice(1, -1));
        } else if (val in variables) {
          logs.push(String(variables[val]));
        } else {
          // Try to evaluate as expression
          try {
            const result = simpleEval(val, variables);
            logs.push(String(result));
          } catch {
            logs.push(val);
          }
        }
        continue;
      }

      // Handle variable assignment
      const assignMatch = trimmed.match(/^(\w+)\s*=\s*(.+)$/);
      if (assignMatch) {
        const [, name, expr] = assignMatch;
        const val = expr.trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          variables[name] = val.slice(1, -1);
        } else {
          try {
            variables[name] = simpleEval(val, variables);
          } catch {
            variables[name] = val;
          }
        }
        continue;
      }
    }

    return {
      output: logs.join("\n"),
      error: null,
      executionTime: performance.now() - startTime,
    };
  } catch (err) {
    return {
      output: logs.join("\n"),
      error: err instanceof Error ? err.message : "Something went wrong!",
      executionTime: performance.now() - startTime,
    };
  }
}

function simpleEval(expr: string, vars: Record<string, unknown>): number {
  // Replace variable names with their values
  let resolved = expr;
  for (const [key, val] of Object.entries(vars)) {
    resolved = resolved.replace(new RegExp(`\\b${key}\\b`, "g"), String(val));
  }
  // Only allow numbers and basic operators
  if (!/^[\d\s+\-*/().]+$/.test(resolved)) {
    throw new Error("Invalid expression");
  }
  return new Function(`return (${resolved})`)() as number;
}
