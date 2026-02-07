import { sql } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const categories = await sql`
    SELECT DISTINCT category FROM tasks WHERE category IS NOT NULL ORDER BY category
  `;
  return NextResponse.json(categories.map((c) => c.category));
}
