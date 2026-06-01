import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const imageFile = formData.get("image") as File;
    const subject = formData.get("subject") as string;
    const count = parseInt(formData.get("count") as string, 10);

    if (!imageFile || !subject || !count) {
      return NextResponse.json({ error: "필수 값이 누락되었습니다." }, { status: 400 });
    }

    const bytes = await imageFile.arrayBuffer();
    const base64 = Buffer.from(bytes).toString("base64");
    const mimeType = imageFile.type || "image/jpeg";

    const systemPrompt = `당신은 한국 중학교 ${subject} 선생님입니다. 학생이 업로드한 문제 사진을 분석하여 학습을 돕는 역할을 합니다.
반드시 다음 JSON 형식으로만 응답하세요. 다른 텍스트는 절대 포함하지 마세요.`;

    const userPrompt = `이 문제 사진을 분석해주세요. 중학교 ${subject} 과목입니다.

다음 JSON 형식으로 정확히 응답해주세요:
{
  "topic": "문제의 핵심 주제 (예: 조선 시대 신분 제도)",
  "concepts": [
    {
      "title": "개념 제목",
      "description": "개념 설명 (2-3문장)"
    }
  ],
  "similarProblems": [
    {
      "number": 1,
      "question": "문제 내용",
      "options": ["①선택지1", "②선택지2", "③선택지3", "④선택지4", "⑤선택지5"],
      "answer": "정답 (객관식은 번호, 주관식은 내용)",
      "explanation": "풀이 설명",
      "type": "객관식"
    }
  ],
  "blankProblems": [
    {
      "number": 1,
      "sentence": "빈칸이 있는 문장 (빈칸은 ___로 표시)",
      "answer": "빈칸 정답",
      "hint": "힌트 (선택)"
    }
  ]
}

규칙:
- concepts: 이 주제와 관련된 중학교 교과서 핵심 개념 3-5개
- similarProblems: 업로드한 문제와 유사한 문제 ${count}개 (객관식 위주, 일부 주관식 포함)
- blankProblems: 핵심 개념 빈칸 채우기 문제 10개 (___로 빈칸 표시)
- 모든 내용은 중학교 수준으로 작성
- 문제는 실제 시험에 나올 법한 수준으로 작성`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: { url: `data:${mimeType};base64,${base64}`, detail: "high" },
            },
            { type: "text", text: userPrompt },
          ],
        },
      ],
      max_tokens: 4000,
      temperature: 0.7,
    });

    const content = response.choices[0]?.message?.content || "";

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ error: "AI 응답을 파싱할 수 없습니다." }, { status: 500 });
    }

    const result = JSON.parse(jsonMatch[0]);
    return NextResponse.json(result);
  } catch (err) {
    console.error("분석 오류:", err);
    const message = err instanceof Error ? err.message : "알 수 없는 오류";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
