"use client";

interface GromitCharacterProps {
  size?: number;
  className?: string;
  mood?: "happy" | "thinking" | "surprised";
}

export default function GromitCharacter({ size = 120, className = "", mood = "happy" }: GromitCharacterProps) {
  const w = size;
  const h = size * 1.2;

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 100 120"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 몸통 */}
      <ellipse cx="50" cy="95" rx="28" ry="22" fill="#d4a96a" />
      {/* 조끼 */}
      <ellipse cx="50" cy="95" rx="20" ry="18" fill="#8b5e3c" />

      {/* 꼬리 */}
      <path d="M22 85 Q10 75 14 65 Q18 58 24 68" fill="none" stroke="#d4a96a" strokeWidth="5" strokeLinecap="round" className="wag" />

      {/* 왼팔 */}
      <ellipse cx="22" cy="90" rx="7" ry="5" fill="#d4a96a" transform="rotate(-20 22 90)" />
      {/* 오른팔 */}
      <ellipse cx="78" cy="90" rx="7" ry="5" fill="#d4a96a" transform="rotate(20 78 90)" />

      {/* 머리 */}
      <ellipse cx="50" cy="52" rx="32" ry="30" fill="#d4a96a" />

      {/* 귀 (왼쪽) */}
      <ellipse cx="22" cy="38" rx="10" ry="18" fill="#c8956a" transform="rotate(-10 22 38)" />
      <ellipse cx="22" cy="40" rx="7" ry="13" fill="#e8b090" transform="rotate(-10 22 40)" />

      {/* 귀 (오른쪽) */}
      <ellipse cx="78" cy="38" rx="10" ry="18" fill="#c8956a" transform="rotate(10 78 38)" />
      <ellipse cx="78" cy="40" rx="7" ry="13" fill="#e8b090" transform="rotate(10 78 40)" />

      {/* 주둥이 */}
      <ellipse cx="50" cy="62" rx="16" ry="12" fill="#e8b090" />

      {/* 코 */}
      <ellipse cx="50" cy="55" rx="7" ry="5" fill="#3a2010" />
      <circle cx="47" cy="53" r="2" fill="rgba(255,255,255,0.4)" />

      {/* 눈 왼쪽 */}
      <g className="blink">
        <ellipse cx="39" cy="45" rx="7" ry="8" fill="white" />
        <ellipse cx="40" cy="46" rx="5" ry="6" fill="#2a1a0a" />
        <circle cx="42" cy="44" r="2" fill="white" />
      </g>

      {/* 눈 오른쪽 */}
      <g className="blink">
        <ellipse cx="61" cy="45" rx="7" ry="8" fill="white" />
        <ellipse cx="62" cy="46" rx="5" ry="6" fill="#2a1a0a" />
        <circle cx="64" cy="44" r="2" fill="white" />
      </g>

      {/* 눈썹 */}
      {mood === "thinking" && (
        <>
          <path d="M33 37 Q39 34 44 37" fill="none" stroke="#6b3a2a" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M56 37 Q61 34 67 37" fill="none" stroke="#6b3a2a" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {mood === "happy" && (
        <>
          <path d="M33 38 Q39 35 44 38" fill="none" stroke="#6b3a2a" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M56 38 Q62 35 68 38" fill="none" stroke="#6b3a2a" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {mood === "surprised" && (
        <>
          <path d="M33 35 Q39 31 44 35" fill="none" stroke="#6b3a2a" strokeWidth="3" strokeLinecap="round" />
          <path d="M56 35 Q62 31 68 35" fill="none" stroke="#6b3a2a" strokeWidth="3" strokeLinecap="round" />
        </>
      )}

      {/* 입 */}
      {mood === "happy" && (
        <path d="M42 67 Q50 74 58 67" fill="none" stroke="#6b3a2a" strokeWidth="2.5" strokeLinecap="round" />
      )}
      {mood === "thinking" && (
        <path d="M44 69 Q50 68 56 69" fill="none" stroke="#6b3a2a" strokeWidth="2.5" strokeLinecap="round" />
      )}
      {mood === "surprised" && (
        <ellipse cx="50" cy="69" rx="5" ry="4" fill="#6b3a2a" />
      )}

      {/* 수염 왼쪽 */}
      <line x1="34" y1="62" x2="18" y2="59" stroke="#6b3a2a" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <line x1="34" y1="65" x2="18" y2="65" stroke="#6b3a2a" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      {/* 수염 오른쪽 */}
      <line x1="66" y1="62" x2="82" y2="59" stroke="#6b3a2a" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <line x1="66" y1="65" x2="82" y2="65" stroke="#6b3a2a" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />

      {/* 발 */}
      <ellipse cx="38" cy="115" rx="10" ry="6" fill="#c8956a" />
      <ellipse cx="62" cy="115" rx="10" ry="6" fill="#c8956a" />
    </svg>
  );
}
