export interface IntroductionSlide {
  id: "support" | "ai" | "verified-helper";
  title: string;
  description: string;
}

export const introductionSlides: IntroductionSlide[] = [
  {
    id: "support",
    title: "어디서든 필요한 도움을 요청하세요",
    description:
      "통역부터 길 찾기, 현장 지원까지 상황에 맞는 도움을 받을 수 있어요.",
  },
  {
    id: "ai",
    title: "AI가 상황 전달을 도와드려요",
    description:
      "요청 내용을 분석하고 서로 다른 언어의 대화를 번역해 더 정확하게 소통할 수 있어요.",
  },
  {
    id: "verified-helper",
    title: "확인된 도우미와 안전하게 연결돼요",
    description:
      "인증 정보와 전문 분야를 확인한 도우미가 필요한 지원을 제공해요.",
  },
];
