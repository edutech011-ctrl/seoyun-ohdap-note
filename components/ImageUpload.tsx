"use client";

import { useRef, useState, DragEvent, ChangeEvent } from "react";
import Image from "next/image";

interface ImageUploadProps {
  onImageSelect: (file: File) => void;
  imagePreview: string | null;
}

export default function ImageUpload({ onImageSelect, imagePreview }: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    onImageSelect(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div>
      <h2 className="text-lg font-bold text-[#3a5a1e] mb-3 flex items-center gap-2">
        <span>📷</span> 문제 사진 업로드
      </h2>
      <div
        className={`upload-area rounded-2xl p-6 text-center cursor-pointer bg-white/60 ${dragging ? "dragging" : ""}`}
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        {imagePreview ? (
          <div className="flex flex-col items-center gap-3">
            <div className="relative w-full max-w-sm mx-auto rounded-xl overflow-hidden shadow-md" style={{ aspectRatio: "4/3" }}>
              <Image src={imagePreview} alt="업로드된 문제" fill className="object-contain" />
            </div>
            <p className="text-sm text-[#5a8a2e] font-medium">
              🔄 다른 사진으로 바꾸려면 클릭하세요
            </p>
          </div>
        ) : (
          <div className="py-8 flex flex-col items-center gap-4">
            <div className="text-6xl">📸</div>
            <div>
              <p className="text-[#3a5a1e] font-bold text-lg">문제 사진을 여기에 끌어다 놓거나</p>
              <p className="text-[#5a8a2e] font-medium">클릭해서 사진을 선택하세요</p>
            </div>
            <p className="text-sm text-gray-400">JPG, PNG, WEBP 지원</p>
          </div>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}
