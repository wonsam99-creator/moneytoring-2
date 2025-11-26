import { NextResponse } from "next/server";
import { newsFeed } from "@/mocks/data/news";

export function GET() {
  return NextResponse.json(newsFeed);
}
