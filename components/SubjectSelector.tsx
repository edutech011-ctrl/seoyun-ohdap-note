"use client";

import { Subject } from "@/app/types";

const SUBJECTS: { name: Subject; emoji: string; color: string }[] = [
  { name: "국어", emoji: "📖", color: "#ff6b6b" },
  { name: "영어", emoji: "🌍", color: "#4ecdc4" },
  { name: "수학", emoji: "📐", color: "#45b7d1" },
  { name: "과학", emoji: "🔬", color: "#96ceb4" },
  { name: "역사", emoji: "🏯", color: "#dda0dd" },
];

interface SubjectSelectorProps {
  selected: Subject | null;
  onChange: (subject: Subject) => void;
}

export default function SubjectSelector({ selected, onChange }: SubjectSelectorProps) {
  return (
    <div>
      <h2 className="text-lg font-bold text-[#3a5a1e] mb-3 flex items-center gap-2">
        <span>📚</span> 과목 선택
      </h2>
      <div className="flex flex-wrap gap-3">
        {SUBJECTS.map(({ name, emoji, color }) => (
          <button
            key={name}
            onClick={() => onChange(name)}
            className={`subject-btn px-5 py-3 rounded-2xl font-bold text-white text-base flex items-center gap-2 ${
              selected === name ? "selected" : ""
            }`}
            style={{ backgroundColor: color }}
          >
            <span>{emoji}</span>
            <span>{name}</span>
            {selected === name && <span className="text-xs">✓</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
