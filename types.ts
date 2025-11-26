export type Metric = {
  label: string;
  value: string;
  delta?: string;
  trend?: "up" | "down" | "neutral";
};

export type AssetSummary = {
  symbol: string;
  name: string;
  currency: "KRW" | "USD";
  price: number;
  change: number;
  changePercent: number;
  marketCap: number;
  tags: string[];
  sector: string;
  sparkline: number[];
};

export type PriceInfo = {
  open: number;
  high: number;
  low: number;
  prevClose: number;
};

export type AssetDetail = AssetSummary & {
  description: string;
  priceInfo: PriceInfo;
  metrics: Metric[];
  earnings: Array<{
    period: string;
    revenue: number;
    eps: number;
    currency: "KRW" | "USD";
  }>;
  peers: string[];
  news: NewsItem[];
};

export type NewsItem = {
  id: string;
  title: string;
  source: string;
  timestamp: string;
  sentiment: "bullish" | "bearish" | "neutral";
  symbolTags: string[];
  excerpt: string;
};

export type CommunityPost = {
  id: string;
  author: string;
  avatar: string;
  timestamp: string;
  title: string;
  body: string;
  sentiment: "bullish" | "bearish" | "neutral";
  symbols: string[];
  likes: number;
  comments: number;
};
