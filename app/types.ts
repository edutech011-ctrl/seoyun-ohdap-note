export type Subject = "국어" | "영어" | "수학" | "과학" | "역사";

export interface AnalysisResult {
  topic: string;
  concepts: Concept[];
  similarProblems: Problem[];
  blankProblems: BlankProblem[];
}

export interface Concept {
  title: string;
  description: string;
}

export interface Problem {
  number: number;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  type: "객관식" | "주관식" | "서술형";
}

export interface BlankProblem {
  number: number;
  sentence: string;
  answer: string;
  hint?: string;
}
