import type { Exercise } from "./database";

export interface ExerciseComponentProps {
  exercise: Exercise;
  onComplete: (correct: boolean) => void;
  isCompleted: boolean;
}

export interface MultipleChoiceOption {
  label: string;
  text: string;
}

export interface PatternMatchData {
  sequence: string[];
  options: string[];
  correctIndex: number;
}

export interface FillBlankData {
  blanks: { id: string; correctAnswer: string; options: string[] }[];
}

export interface DragDropItem {
  id: string;
  text: string;
}
