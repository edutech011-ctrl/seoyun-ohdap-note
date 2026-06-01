"use client";

import { useState } from "react";
import Image from "next/image";
import SubjectSelector from "@/components/SubjectSelector";
import ImageUpload from "@/components/ImageUpload";
import ProblemCountSelector from "@/components/ProblemCountSelector";
import ResultsDisplay from "@/components/ResultsDisplay";
import { Subject, AnalysisResult } from "@/app/types";

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File) => {
    setImageFile(file);
    setResult(null);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleGenerate = async () => {
    if (!subject || !imageFile) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("image", imageFile);
      formData.append("subject", subject);
      formData.append("count", count.toString());

      const res = await fetch("/api/analyze", { method: "POST", body: formData });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "오류가 발생했습니다.");
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const canGenerate = subject && imageFile && !loading;

  return (
    <main className="min-h-screen pb-16 relative">

      {/* 양쪽 그로밋 고정 장식 */}
      <div className="fixed left-0 top-0 bottom-0 w-72 pointer-events-none z-10 flex items-end bounce-slow"
        style={{ filter: "drop-shadow(4px 0 16px rgba(0,0,0,0.18))" }}>
        <Image
          src="/gromit.png"
          alt="그로밋"
          width={320}
          height={520}
          className="object-contain w-full h-full"
          style={{ transform: "scaleX(-1)", objectPosition: "bottom" }}
        />
      </div>

      <div className="fixed right-0 top-0 bottom-0 w-72 pointer-events-none z-10 flex items-end bounce-slow"
        style={{ filter: "drop-shadow(-4px 0 16px rgba(0,0,0,0.18))", animationDelay: "0.4s" }}>
        <Image
          src="/gromit.png"
          alt="그로밋"
          width={320}
          height={520}
          className="object-contain w-full h-full"
          style={{ objectPosition: "bottom" }}
        />
      </div>

      {/* 헤더 */}
      <header className="relative overflow-hidden py-6 px-4"
        style={{ background: "linear-gradient(135deg, #7dbf3e, #5a9e1e)" }}
      >
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-2xl sm:text-3xl font-black text-white drop-shadow-md leading-tight">
            🐾 서윤이의 오답노트 🐾
          </h1>
          <p className="text-green-100 text-sm mt-1 font-medium">
            📸 사진 업로드 → 🤖 AI 분석 → 📝 문제 생성
          </p>
        </div>
        <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20 bg-white" />
        <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full opacity-15 bg-white" />
      </header>

      {/* 메인 콘텐츠 */}
      <div className="max-w-2xl mx-auto px-4 mt-6 space-y-5">

        <div className="card p-5">
          <SubjectSelector selected={subject} onChange={setSubject} />
        </div>

        <div className="card p-5">
          <ImageUpload onImageSelect={handleImageSelect} imagePreview={imagePreview} />
        </div>

        <div className="card p-5">
          <ProblemCountSelector count={count} onChange={setCount} />
        </div>

        {(!subject || !imageFile) && (
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/60 border-2 border-dashed border-[#7dbf3e]">
            <span className="text-3xl">🐾</span>
            <div className="text-sm text-[#3a5a1e]">
              {!subject && !imageFile && <p>과목을 선택하고 문제 사진을 올려주세요!</p>}
              {subject && !imageFile && <p><strong>{subject}</strong> 선택됨! 문제 사진을 업로드해주세요 📸</p>}
              {!subject && imageFile && <p>사진이 준비됐어요! 과목을 선택해주세요 📚</p>}
            </div>
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={!canGenerate}
          className="generate-btn w-full py-5 rounded-2xl text-white font-black text-xl flex items-center justify-center gap-3"
        >
          {loading ? (
            <>
              <span className="inline-block w-6 h-6 border-3 border-white/30 border-t-white rounded-full spin-slow" />
              AI가 문제를 만들고 있어요...
            </>
          ) : (
            <>
              <span className="text-2xl">✨</span>
              문제 생성하기!
              <span className="text-2xl">✨</span>
            </>
          )}
        </button>

        {loading && (
          <div className="flex flex-col items-center gap-3 py-6">
            <div className="bounce-slow text-6xl">🐾</div>
            <div className="text-center">
              <p className="text-[#3a5a1e] font-bold text-lg">열심히 분석 중이에요...</p>
              <p className="text-[#5a8a2e] text-sm">잠깐만 기다려 주세요!</p>
            </div>
            <div className="flex gap-2 mt-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-3 h-3 rounded-full bg-[#7dbf3e]"
                  style={{ animation: `bounce-slow 1.2s ease-in-out ${i * 0.3}s infinite` }}
                />
              ))}
            </div>
          </div>
        )}

        {error && (
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-red-50 border-2 border-red-200">
            <span className="text-2xl flex-shrink-0">😢</span>
            <div>
              <p className="font-bold text-red-700">오류가 발생했어요</p>
              <p className="text-red-600 text-sm mt-1">{error}</p>
              {error.includes("API") && (
                <p className="text-red-500 text-xs mt-1">
                  💡 .env.local 파일에 OPENAI_API_KEY를 설정했는지 확인해주세요
                </p>
              )}
            </div>
          </div>
        )}

        {result && (
          <div>
            <p className="text-[#3a5a1e] font-bold text-lg mb-2">🎉 문제가 완성됐어요!</p>
            <ResultsDisplay result={result} />
          </div>
        )}
      </div>

      <footer className="mt-12 text-center text-xs text-[#5a8a2e] opacity-60">
        <p>서윤이의 오답노트 🐾 Powered by GPT-4o</p>
      </footer>
    </main>
  );
}
