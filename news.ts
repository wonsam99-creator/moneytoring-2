import { NewsItem } from "@/lib/services/types";

export const newsFeed: NewsItem[] = [
  {
    id: "news-001",
    title: "삼성전자, 차세대 HBM3e 양산 본격화",
    source: "Moneytoring Insights",
    timestamp: new Date().toISOString(),
    sentiment: "bullish",
    symbolTags: ["005930"],
    excerpt: "AI 수요 확대에 맞춰 고대역폭 메모리 라인 가동률을 90%까지 끌어올린다는 계획.",
  },
  {
    id: "news-002",
    title: "테슬라, 로보택시 프로토타입 공개",
    source: "CNBC",
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    sentiment: "bullish",
    symbolTags: ["TSLA"],
    excerpt: "자율주행 상용화를 위한 OTA 업데이트 일정이 공개되었습니다.",
  },
  {
    id: "news-003",
    title: "코스피, 외국인 순매수에 2,700선 회복",
    source: "연합뉴스",
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    sentiment: "neutral",
    symbolTags: ["KS11"],
    excerpt: "미국 CPI 둔화에 따른 위험자산 선호심리가 반영되었습니다.",
  },
  {
    id: "news-004",
    title: "엔비디아, 데이터센터 GPU 신제품 발표",
    source: "Reuters",
    timestamp: new Date(Date.now() - 1000 * 60 * 95).toISOString(),
    sentiment: "bullish",
    symbolTags: ["NVDA"],
    excerpt: "차세대 AI 가속기를 통해 전력 효율과 처리 속도를 30% 개선한다고 밝혔습니다.",
  },
  {
    id: "news-005",
    title: "달러 약세, 원·달러 환율 1,340원대로 하락",
    source: "Bloomberg",
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    sentiment: "bearish",
    symbolTags: ["KRWUSD"],
    excerpt: "연준 완화 기대감이 높아지며 신흥국 통화가 일제히 강세를 보였습니다.",
  },
];
