import { sql } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const priority = searchParams.get("priority");
  const category = searchParams.get("category");
  const search = searchParams.get("search");

  let query = "SELECT * FROM tasks WHERE 1=1";
  const params: (string | number)[] = [];
  let paramIndex = 1;

  if (status && status !== "all") {
    query += ` AND status = $${paramIndex}`;
    params.push(status);
    paramIndex++;
  }

  if (priority && priority !== "all") {
    query += ` AND priority = $${paramIndex}`;
    params.push(priority);
    paramIndex++;
  }

  if (category && category !== "all") {
    query += ` AND category = $${paramIndex}`;
    params.push(category);
    paramIndex++;
  }

  if (search) {
    query += ` AND (title ILIKE $${paramIndex} OR description ILIKE $${paramIndex})`;
    params.push(`%${search}%`);
    paramIndex++;
  }

  query += " ORDER BY CASE priority WHEN 'high' THEN 1 WHEN 'medium' THEN 2 WHEN 'low' THEN 3 END, created_at DESC";

  const tasks = await sql(query, params);
  return NextResponse.json(tasks);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title, description, status, priority, category, due_date } = body;

  if (!title || !title.trim()) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const tasks = await sql`
    INSERT INTO tasks (title, description, status, priority, category, due_date)
    VALUES (${title.trim()}, ${description || null}, ${status || "todo"}, ${priority || "medium"}, ${category || null}, ${due_date || null})
    RETURNING *
  `;

  return NextResponse.json(tasks[0], { status: 201 });
}
