import { AssetDetail, AssetSummary, NewsItem } from "@/lib/services/types";

export const assetSummaries: AssetSummary[] = [
  {
    symbol: "005930",
    name: "삼성전자",
    currency: "KRW",
    price: 72000,
    change: 900,
    changePercent: 1.27,
    marketCap: 430_000_000_000_000,
    tags: ["반도체", "대형주"],
    sector: "IT",
    sparkline: [68000, 69000, 70000, 69500, 71000, 72000],
  },
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    currency: "USD",
    price: 189.4,
    change: -0.9,
    changePercent: -0.47,
    marketCap: 2_370_000_000_000,
    tags: ["빅테크", "해외주식"],
    sector: "IT",
    sparkline: [186.5, 187.2, 188.6, 190.0, 189.8, 189.4],
  },
  {
    symbol: "TSLA",
    name: "Tesla Inc.",
    currency: "USD",
    price: 72.6,
    change: 1.9,
    changePercent: 2.61,
    marketCap: 245_000_000_000,
    tags: ["전기차", "성장주"],
    sector: "자동차",
    sparkline: [68.5, 69.2, 70.1, 71.9, 72.3, 72.6],
  },
  {
    symbol: "035420",
    name: "NAVER",
    currency: "KRW",
    price: 208000,
    change: -4000,
    changePercent: -1.88,
    marketCap: 340_000_000_000_000,
    tags: ["플랫폼", "코스피"],
    sector: "IT",
    sparkline: [200000, 206000, 210000, 213000, 212000, 208000],
  },
];

const baseNews: NewsItem[] = [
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
    title: "Apple, Vision Pro 2세대 로드맵 공개",
    source: "Bloomberg",
    timestamp: new Date(Date.now() - 1000 * 60 * 55).toISOString(),
    sentiment: "neutral",
    symbolTags: ["AAPL"],
    excerpt: "생태계 확장을 위해 개발자 인센티브 프로그램 확대.",
  },
  {
    id: "news-003",
    title: "테슬라, 로보택시 프로토타입 공개",
    source: "CNBC",
    timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    sentiment: "bullish",
    symbolTags: ["TSLA"],
    excerpt: "자율주행 알고리즘 개선, 2025년 상용화를 목표.",
  },
];

export const assetDetails: Record<string, AssetDetail> = {
  "005930": {
    ...assetSummaries[0],
    description:
      "삼성전자는 글로벌 메모리 시장을 선도하는 기업으로 AI 데이터센터향 고대역폭 메모리 수요 확대에 따라 실적 모멘텀이 강화되고 있습니다.",
    priceInfo: {
      open: 71200,
      high: 72600,
      low: 70500,
      prevClose: 71100,
    },
    metrics: [
      { label: "PER", value: "14.2x", delta: "+0.5x", trend: "up" },
      { label: "ROE", value: "8.4%", delta: "+1.2%", trend: "up" },
      { label: "배당수익률", value: "1.9%", trend: "neutral" },
      { label: "부채비율", value: "28%", trend: "down" },
    ],
    earnings: [
      { period: "2023 Q4", revenue: 84_800_000_000_000, eps: 390, currency: "KRW" },
      { period: "2024 Q1", revenue: 89_700_000_000_000, eps: 430, currency: "KRW" },
      { period: "2024 Q2E", revenue: 92_500_000_000_000, eps: 470, currency: "KRW" },
    ],
    peers: ["000660", "AAPL", "NVDA"],
    news: baseNews,
  },
  AAPL: {
    ...assetSummaries[1],
    description:
      "애플은 고마진 서비스 부문 성장과 하드웨어 생태계 확장으로 안정적인 현금흐름을 창출합니다.",
    priceInfo: {
      open: 190.3,
      high: 191.0,
      low: 188.4,
      prevClose: 190.3,
    },
    metrics: [
      { label: "PER", value: "27.8x", delta: "-0.2x", trend: "down" },
      { label: "ROE", value: "147%", delta: "+5%", trend: "up" },
      { label: "FCF 마진", value: "24%", trend: "neutral" },
      { label: "EPS 성장률", value: "9%", trend: "up" },
    ],
    earnings: [
      { period: "2023 Q4", revenue: 119_600_000_000, eps: 2.18, currency: "USD" },
      { period: "2024 Q1", revenue: 123_500_000_000, eps: 2.31, currency: "USD" },
      { period: "2024 Q2E", revenue: 122_400_000_000, eps: 2.35, currency: "USD" },
    ],
    peers: ["GOOGL", "MSFT", "005930"],
    news: baseNews.filter((item) => item.symbolTags.includes("AAPL")),
  },
  TSLA: {
    ...assetSummaries[2],
    description:
      "테슬라는 제조 경쟁력 개선과 에너지 사업부 성장이 동시에 나타나며 멀티플 재평가를 기대하고 있습니다.",
    priceInfo: {
      open: 70.9,
      high: 73.5,
      low: 70.2,
      prevClose: 70.7,
    },
    metrics: [
      { label: "PER", value: "62.1x", delta: "+2.1x", trend: "up" },
      { label: "Gross Margin", value: "19%", trend: "down" },
      { label: "EBITDA", value: "12.8B USD", trend: "neutral" },
      { label: "FSD Penetration", value: "28%", trend: "up" },
    ],
    earnings: [
      { period: "2023 Q4", revenue: 25_200_000_000, eps: 0.66, currency: "USD" },
      { period: "2024 Q1", revenue: 24_500_000_000, eps: 0.73, currency: "USD" },
      { period: "2024 Q2E", revenue: 26_100_000_000, eps: 0.78, currency: "USD" },
    ],
    peers: ["GM", "F", "NIO"],
    news: baseNews.filter((item) => item.symbolTags.includes("TSLA")),
  },
  "035420": {
    ...assetSummaries[3],
    description:
      "네이버는 검색, 쇼핑, 클라우드, 콘텐츠 사업을 복합적으로 영위하며 국내외 플랫폼과 경쟁합니다.",
    priceInfo: {
      open: 212000,
      high: 213500,
      low: 206500,
      prevClose: 212000,
    },
    metrics: [
      { label: "PER", value: "22.0x", trend: "neutral" },
      { label: "ROE", value: "13%", trend: "up" },
      { label: "영업이익률", value: "18%", trend: "up" },
      { label: "구독자수", value: "12.3M", trend: "up" },
    ],
    earnings: [
      { period: "2023 Q4", revenue: 22_300_000_000_000, eps: 980, currency: "KRW" },
      { period: "2024 Q1", revenue: 23_100_000_000_000, eps: 1010, currency: "KRW" },
      { period: "2024 Q2E", revenue: 24_200_000_000_000, eps: 1090, currency: "KRW" },
    ],
    peers: ["035720", "068270", "036570"],
    news: baseNews.filter((item) => item.symbolTags.includes("035420")),
  },
};
