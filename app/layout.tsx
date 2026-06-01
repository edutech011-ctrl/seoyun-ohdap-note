import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "서윤이의 오답노트 🐾",
  description: "사진을 올리면 AI가 비슷한 문제를 만들어줘요!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
