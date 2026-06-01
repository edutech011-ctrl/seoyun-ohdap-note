"use client";

import { useState } from "react";
import { AnalysisResult } from "@/app/types";

interface ResultsDisplayProps {
  result: AnalysisResult;
}

type Tab = "concepts" | "similar" | "blank";

export default function ResultsDisplay({ result }: ResultsDisplayProps) {
  const [tab, setTab] = useState<Tab>("concepts");
  const [showAnswers, setShowAnswers] = useState<Record<number, boolean>>({});

  const toggleAnswer = (idx: number) => {
    setShowAnswers((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const renderSentenceWithBlank = (sentence: string) => {
    const parts = sentence.split("___");
    return parts.map((part, i) => (
      <span key={i}>
        {part}
        {i < parts.length - 1 && <span className="blank">　　　</span>}
      </span>
    ));
  };

  return (
    <div className="card p-6 mt-6">
      {/* 주제 헤더 */}
      <div className="flex items-center gap-3 mb-5 p-4 rounded-2xl" style={{ background: "linear-gradient(135deg, #e8f8d0, #d0f0a8)" }}>
        <span className="text-3xl">🎯</span>
        <div>
          <p className="text-xs text-[#5a8a2e] font-medium">분석된 주제</p>
          <p className="text-xl font-bold text-[#2a4a0e]">{result.topic}</p>
        </div>
      </div>

      {/* 탭 */}
      <div className="flex border-b-2 border-[#e0f0c0] mb-5 gap-1">
        {(
          [
            { key: "concepts", label: "💡 핵심 개념", count: result.concepts.length },
            { key: "similar", label: "📝 유사 문제", count: result.similarProblems.length },
            { key: "blank", label: "✏️ 빈칸 채우기", count: result.blankProblems.length },
          ] as const
        ).map(({ key, label, count }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`tab-btn flex-1 py-3 text-sm font-medium rounded-t-xl transition-colors ${
              tab === key
                ? "active bg-[#f0fce0] text-[#4a7c1e]"
                : "text-gray-500 hover:text-[#4a7c1e] hover:bg-[#f8ffe8]"
            }`}
          >
            {label}
            <span className="ml-1 text-xs bg-[#4a7c1e] text-white rounded-full px-1.5 py-0.5">
              {count}
            </span>
          </button>
        ))}
      </div>

      {/* 핵심 개념 탭 */}
      {tab === "concepts" && (
        <div className="space-y-3">
          {result.concepts.map((concept, i) => (
            <div key={i} className="concept-card">
              <div className="flex items-start gap-3">
                <span className="text-2xl mt-0.5">
                  {["📌", "🔑", "💎", "⭐", "🌟"][i % 5]}
                </span>
                <div>
                  <p className="font-bold text-[#1a4a7e] text-base mb-1">{concept.title}</p>
                  <p className="text-gray-700 text-sm leading-relaxed">{concept.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 유사 문제 탭 */}
      {tab === "similar" && (
        <div className="space-y-4">
          {result.similarProblems.map((problem, i) => (
            <div key={i} className="problem-card">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="bg-[#ffd700] text-[#5a3a00] rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {problem.number}
                  </span>
                  <span className="text-xs bg-white text-gray-500 px-2 py-0.5 rounded-full border border-gray-200">
                    {problem.type}
                  </span>
                </div>
                <button
                  onClick={() => toggleAnswer(i)}
                  className="text-xs bg-[#4a7c1e] text-white px-3 py-1 rounded-full hover:bg-[#3a6a10] transition-colors flex-shrink-0"
                >
                  {showAnswers[i] ? "정답 숨기기" : "정답 보기"}
                </button>
              </div>

              <p className="text-gray-800 font-medium mb-3 leading-relaxed">{problem.question}</p>

              {problem.options && problem.options.length > 0 && (
                <ul className="space-y-1 mb-3">
                  {problem.options.map((opt, j) => (
                    <li key={j} className="text-sm text-gray-700 flex gap-2">
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              )}

              {showAnswers[i] && (
                <div className="mt-3 p-3 rounded-xl bg-white/80 border border-[#ffd700]">
                  <p className="text-sm font-bold text-[#4a7c1e] mb-1">
                    정답: {problem.answer}
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed">{problem.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 빈칸 채우기 탭 */}
      {tab === "blank" && (
        <div className="space-y-3">
          <p className="text-sm text-[#5a8a2e] mb-4 flex items-center gap-2">
            <span>💡</span>
            빈칸에 알맞은 말을 넣어보세요!
          </p>
          {result.blankProblems.map((problem, i) => (
            <div key={i} className="problem-card">
              <div className="flex items-start gap-3">
                <span className="bg-[#ffd700] text-[#5a3a00] rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                  {problem.number}
                </span>
                <div className="flex-1">
                  <p className="text-gray-800 leading-relaxed text-base">
                    {renderSentenceWithBlank(problem.sentence)}
                  </p>
                  {problem.hint && (
                    <p className="text-xs text-gray-400 mt-1">힌트: {problem.hint}</p>
                  )}
                  <button
                    onClick={() => toggleAnswer(100 + i)}
                    className="mt-2 text-xs bg-[#4a7c1e] text-white px-3 py-1 rounded-full hover:bg-[#3a6a10] transition-colors"
                  >
                    {showAnswers[100 + i] ? `정답: ${problem.answer}` : "정답 확인"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
