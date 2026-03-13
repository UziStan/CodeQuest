"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Lightbulb, ChevronDown, Zap } from "lucide-react";

interface InstructionsPanelProps {
  instructions: string;
  hints: string[];
  hintXPCost: number;
  onUseHint: () => void;
  hintsUsed: number;
}

export function InstructionsPanel({
  instructions,
  hints,
  hintXPCost,
  onUseHint,
  hintsUsed,
}: InstructionsPanelProps) {
  const [showHints, setShowHints] = useState(false);
  const availableHints = hints.slice(0, hintsUsed + 1);
  const hasMoreHints = hintsUsed < hints.length;

  return (
    <div className="rounded-xl border-2 border-border bg-card overflow-hidden">
      {/* Instructions */}
      <div className="p-5">
        <div className="prose prose-sm max-w-none font-body text-foreground">
          <div dangerouslySetInnerHTML={{ __html: formatMarkdown(instructions) }} />
        </div>
      </div>

      {/* Hints section */}
      {hints.length > 0 && (
        <div className="border-t border-border">
          <button
            onClick={() => setShowHints(!showHints)}
            className="flex items-center justify-between w-full px-5 py-3 text-sm font-display font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            <div className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              Hints ({hintsUsed}/{hints.length} used)
            </div>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${showHints ? "rotate-180" : ""}`}
            />
          </button>

          {showHints && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              className="px-5 pb-4 space-y-3"
            >
              {availableHints.map((hint, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-2 bg-warning/10 text-warning rounded-lg p-3"
                >
                  <Lightbulb className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <p className="text-sm font-body text-foreground">{hint}</p>
                </motion.div>
              ))}

              {hasMoreHints && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onUseHint}
                  className="w-full"
                >
                  <Lightbulb className="w-4 h-4" />
                  Get Next Hint
                  <span className="text-xs text-destructive flex items-center gap-0.5">
                    <Zap className="w-3 h-3" />-{hintXPCost} XP
                  </span>
                </Button>
              )}
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}

// Simple markdown to HTML (just basics for instructions)
export function formatMarkdown(text: string): string {
  return text
    // Handle literal \n from SQL/JSON strings
    .replace(/\\n/g, "\n")
    .replace(/^## (.+)$/gm, '<h2 class="text-xl font-display font-bold mb-3">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 class="text-lg font-display font-bold mb-2">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`(.+?)`/g, '<code class="bg-muted px-1.5 py-0.5 rounded text-primary font-mono text-sm">$1</code>')
    .replace(/\n/g, "<br />");
}
