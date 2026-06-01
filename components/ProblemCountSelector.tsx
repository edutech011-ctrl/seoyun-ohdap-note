"use client";

const COUNTS = [3, 5, 7, 10, 15, 20];

interface ProblemCountSelectorProps {
  count: number;
  onChange: (count: number) => void;
}

export default function ProblemCountSelector({ count, onChange }: ProblemCountSelectorProps) {
  return (
    <div>
      <h2 className="text-lg font-bold text-[#3a5a1e] mb-3 flex items-center gap-2">
        <span>🔢</span> 문제 개수 선택
        <span className="text-sm font-normal text-[#5a8a2e]">(유사 문제)</span>
      </h2>
      <div className="flex flex-wrap gap-2">
        {COUNTS.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`subject-btn w-14 h-12 rounded-2xl font-bold text-base transition-colors ${
              count === n
                ? "selected bg-[#4a7c1e] text-white"
                : "bg-white text-[#4a7c1e] border-2 border-[#7dbf3e]"
            }`}
          >
            {n}
          </button>
        ))}
      </div>
      <p className="text-sm text-[#7a9a5e] mt-2">
        * 빈칸 채우기 문제는 항상 10개 생성됩니다
      </p>
    </div>
  );
}
