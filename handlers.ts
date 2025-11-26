import { http, HttpResponse } from "msw";
import { assetSummaries, assetDetails } from "./data/assets";
import { newsFeed } from "./data/news";
import { communityFeed } from "./data/feed";

export const handlers = [
  http.get("/api/assets", () => {
    return HttpResponse.json(assetSummaries);
  }),
  http.get("/api/assets/:symbol", ({ params }) => {
    const symbol = params.symbol?.toString().toUpperCase();
    const detail = symbol ? assetDetails[symbol] : null;
    if (!detail) {
      return HttpResponse.json({ message: "Not found" }, { status: 404 });
    }
    return HttpResponse.json(detail);
  }),
  http.get("/api/assets/search", ({ request }) => {
    const url = new URL(request.url);
    const query = url.searchParams.get("q")?.toLowerCase() ?? "";
    const filtered = assetSummaries.filter(
      (item) =>
        item.symbol.toLowerCase().includes(query) ||
        item.name.toLowerCase().includes(query)
    );
    return HttpResponse.json(filtered);
  }),
  http.get("/api/news", () => {
    return HttpResponse.json(newsFeed);
  }),
  http.get("/api/feed", () => {
    return HttpResponse.json(communityFeed);
  }),
];
