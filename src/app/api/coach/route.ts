import { NextResponse } from "next/server";
import { buildFallback } from "@/lib/coach-copy";
import { isPlatformId } from "@/data/platforms";
import { scoreAnswers } from "@/lib/score";

// Static coaching avoids uncapped external API calls in the public experience.
export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Expected JSON." }, { status: 400 }); }
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Expected an object." }, { status: 400 });
  const record = body as Record<string, unknown>;
  if (!isPlatformId(record.platform)) return NextResponse.json({ error: "Unknown platform." }, { status: 400 });
  if (!Array.isArray(record.answers) || record.answers.length !== 6 || record.answers.some((answer) => answer !== 0 && answer !== 1 && answer !== 2)) {
    return NextResponse.json({ error: "Answers must be six scores of 0, 1, or 2." }, { status: 400 });
  }
  const answers = record.answers as number[];
  const { score, level } = scoreAnswers(answers);
  return NextResponse.json({ ...buildFallback(record.platform, answers), source: "fallback", score, level });
}
