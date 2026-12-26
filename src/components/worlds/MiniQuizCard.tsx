"use client";

import { useState } from "react";
import { HelpCircle } from "lucide-react";

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  successNote: string;
}

const DEFAULT_QUESTION: QuizQuestion = {
  question: "What is guaranteed to make the best memories even better?",
  options: ["Good snacks & laughter", "Awkward silence", "A dead phone battery"],
  correctIndex: 0,
  successNote: "100% correct! Zero surprise you nailed that one.",
};

export function MiniQuizCard({
  quiz = DEFAULT_QUESTION,
  className = "rounded-3xl border border-white/20 bg-white/10 p-6",
}: {
  quiz?: QuizQuestion;
  className?: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [skipped, setSkipped] = useState(false);

  if (skipped) {
    return (
      <div className={className}>
        <p className="text-xs font-semibold opacity-75">
          Quiz skipped — every message remains unlocked!
        </p>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-80">
          <HelpCircle className="h-4 w-4" /> Optional Mini Quiz
        </p>
        <button
          type="button"
          onClick={() => setSkipped(true)}
          className="text-xs font-semibold underline opacity-70 hover:opacity-100"
        >
          Skip
        </button>
      </div>
      <p className="mt-3 text-base font-bold">{quiz.question}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {quiz.options.map((opt, idx) => (
          <button
            key={opt}
            type="button"
            onClick={() => setSelected(idx)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
              selected === idx
                ? idx === quiz.correctIndex
                  ? "border-emerald-400 bg-emerald-500/25"
                  : "border-amber-400 bg-amber-500/25"
                : "border-current/25 hover:bg-white/10"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
      {selected !== null && (
        <p className="mt-3 text-xs font-semibold opacity-90">
          {selected === quiz.correctIndex
            ? quiz.successNote
            : "Haha close enough! You still win the whole adventure anyway."}
        </p>
      )}
    </div>
  );
}
