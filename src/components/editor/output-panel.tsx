"use client";

import { motion, AnimatePresence } from "motion/react";
import { Terminal, AlertTriangle, CheckCircle2 } from "lucide-react";

interface OutputPanelProps {
  output: string;
  error: string | null;
  isRunning: boolean;
  executionTime?: number;
}

export function OutputPanel({ output, error, isRunning, executionTime }: OutputPanelProps) {
  return (
    <div className="rounded-xl border-2 border-border bg-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-muted/50 border-b border-border">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-display font-semibold">Output</span>
        </div>
        {executionTime !== undefined && executionTime > 0 && (
          <span className="text-xs text-muted-foreground font-body">
            {executionTime.toFixed(0)}ms
          </span>
        )}
      </div>

      {/* Output body */}
      <div className="p-4 min-h-[120px] max-h-[300px] overflow-y-auto font-mono text-sm">
        <AnimatePresence mode="wait">
          {isRunning ? (
            <motion.div
              key="running"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-muted-foreground"
            >
              <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              Running your code...
            </motion.div>
          ) : error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              {output && (
                <pre className="whitespace-pre-wrap text-foreground">{output}</pre>
              )}
              <div className="flex items-start gap-2 text-destructive bg-destructive/10 p-3 rounded-lg">
                <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <pre className="whitespace-pre-wrap">{error}</pre>
              </div>
            </motion.div>
          ) : output ? (
            <motion.div
              key="output"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              <pre className="whitespace-pre-wrap text-foreground">{output}</pre>
              <div className="flex items-center gap-1.5 text-success text-xs mt-2">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Code ran successfully!
              </div>
            </motion.div>
          ) : (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-muted-foreground italic"
            >
              Click &quot;Run&quot; to see your code in action! ✨
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
