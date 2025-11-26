import { CommunityPost } from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE ?? ""}${path}`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return res.json();
}

export function getCommunityFeed(): Promise<CommunityPost[]> {
  return fetchJson("/api/feed");
}
