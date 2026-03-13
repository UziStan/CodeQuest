"use client";

import { useState, useMemo, useEffect, useId } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useSound } from "@/providers/sound-provider";
import {
  DndContext,
  closestCenter,
  type DragEndEvent,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Check, X } from "lucide-react";
import type { ExerciseComponentProps, DragDropItem } from "@/types/exercises";

interface DragDropExerciseProps extends ExerciseComponentProps {
  variant?: "default" | "numbered";
}

export function DragDropExercise({
  exercise,
  onComplete,
  isCompleted,
  variant = "default",
}: DragDropExerciseProps) {
  const { playSound } = useSound();
  const dndId = useId();
  const [checked, setChecked] = useState(false);

  const initialItems: DragDropItem[] = useMemo(() => {
    try {
      return JSON.parse(exercise.starter_code);
    } catch {
      return [];
    }
  }, [exercise.starter_code]);

  const correctOrder: string[] = useMemo(() => {
    try {
      return JSON.parse(exercise.solution_code);
    } catch {
      return [];
    }
  }, [exercise.solution_code]);

  const [items, setItems] = useState<DragDropItem[]>(initialItems);

  const itemResults: Record<string, boolean> = useMemo(() => {
    if (!checked && !isCompleted) return {};
    const results: Record<string, boolean> = {};
    items.forEach((item, i) => {
      results[item.id] = item.id === correctOrder[i];
    });
    return results;
  }, [checked, isCompleted, items, correctOrder]);

  const allCorrect = useMemo(
    () =>
      (checked || isCompleted) &&
      items.every((item, i) => item.id === correctOrder[i]),
    [checked, isCompleted, items, correctOrder]
  );

  // Set correct order when already completed
  useEffect(() => {
    if (isCompleted) {
      const sorted = [...initialItems].sort(
        (a, b) => correctOrder.indexOf(a.id) - correctOrder.indexOf(b.id)
      );
      setItems(sorted);
    }
  }, [isCompleted, initialItems, correctOrder]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 150, tolerance: 5 },
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    if (checked || isCompleted) return;

    const { active, over } = event;
    if (!over || active.id === over.id) return;

    playSound("click");

    setItems((prev) => {
      const oldIndex = prev.findIndex((item) => item.id === active.id);
      const newIndex = prev.findIndex((item) => item.id === over.id);
      return arrayMove(prev, oldIndex, newIndex);
    });
  };

  const handleCheck = () => {
    if (checked || isCompleted) return;

    playSound("submit");
    setChecked(true);

    const isAllCorrect = items.every(
      (item, i) => item.id === correctOrder[i]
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
    setItems(initialItems);
  };

  if (initialItems.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground font-body">
        This exercise could not be loaded.
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Sortable list */}
      <DndContext
        id={dndId}
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={items.map((item) => item.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3">
            {items.map((item, index) => (
              <SortableItem
                key={item.id}
                item={item}
                index={index}
                variant={variant}
                checked={checked || isCompleted}
                isCorrect={itemResults[item.id]}
                disabled={checked || isCompleted}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Check / Retry button */}
      <motion.div
        className="flex justify-center mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {!checked && !isCompleted && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleCheck}
            className="
              px-8 py-3 rounded-xl font-display font-bold text-base
              bg-primary text-primary-foreground shadow-md
              hover:shadow-lg cursor-pointer transition-shadow
            "
          >
            Check Order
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
        {(checked || isCompleted) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6 text-center"
          >
            {allCorrect ? (
              <p className="font-display font-bold text-success text-lg">
                Great work! The order is perfect!
              </p>
            ) : !isCompleted ? (
              <p className="font-display font-bold text-destructive text-lg">
                Almost! Check the red items and try again.
              </p>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- SortableItem sub-component ---------- */

interface SortableItemProps {
  item: DragDropItem;
  index: number;
  variant: "default" | "numbered";
  checked: boolean;
  isCorrect?: boolean;
  disabled: boolean;
}

function SortableItem({
  item,
  index,
  variant,
  checked,
  isCorrect,
  disabled,
}: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id, disabled });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const borderColor = checked
    ? isCorrect
      ? "border-success bg-success/8 shadow-success/15"
      : "border-destructive bg-destructive/8 shadow-destructive/15"
    : "border-muted bg-card";

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      initial={{ opacity: 0, x: -30 }}
      animate={{
        opacity: 1,
        x: 0,
        ...(checked && !isCorrect
          ? { x: [0, -5, 5, -3, 3, 0] }
          : {}),
      }}
      transition={
        checked && !isCorrect
          ? { x: { duration: 0.4 } }
          : { delay: index * 0.06, duration: 0.35, type: "spring", stiffness: 200 }
      }
      className={`
        flex items-center gap-3 px-4 py-3.5 rounded-xl border-2
        shadow-sm transition-colors duration-200
        ${borderColor}
        ${isDragging ? "z-50 shadow-xl scale-105 opacity-90" : ""}
        ${!disabled ? "hover:shadow-md" : ""}
      `}
    >
      {/* Numbered badge or grip handle */}
      {variant === "numbered" && (
        <span
          className={`
            flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center
            font-display font-bold text-sm
            ${
              checked
                ? isCorrect
                  ? "bg-success/20 text-success"
                  : "bg-destructive/20 text-destructive"
                : "bg-primary/15 text-primary"
            }
          `}
        >
          {index + 1}
        </span>
      )}

      {/* Grip handle */}
      <button
        type="button"
        className={`
          flex-shrink-0 p-1 rounded-md text-muted-foreground
          ${!disabled ? "cursor-grab active:cursor-grabbing hover:text-foreground hover:bg-muted/50" : "cursor-default opacity-40"}
        `}
        {...attributes}
        {...listeners}
      >
        <GripVertical className="w-5 h-5" />
      </button>

      {/* Item text */}
      <span className="flex-1 font-body font-semibold text-foreground text-sm sm:text-base">
        {item.text}
      </span>

      {/* Result icon */}
      {checked && (
        <motion.span
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
          className="flex-shrink-0"
        >
          {isCorrect ? (
            <Check className="w-5 h-5 text-success" />
          ) : (
            <X className="w-5 h-5 text-destructive" />
          )}
        </motion.span>
      )}
    </motion.div>
  );
}
