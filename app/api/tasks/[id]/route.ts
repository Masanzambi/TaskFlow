import { sql } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { title, description, status, priority, category, due_date } = body;

  const fields: string[] = [];
  const values: (string | number | null)[] = [];
  let paramIndex = 1;

  if (title !== undefined) {
    fields.push(`title = $${paramIndex}`);
    values.push(title.trim());
    paramIndex++;
  }
  if (description !== undefined) {
    fields.push(`description = $${paramIndex}`);
    values.push(description || null);
    paramIndex++;
  }
  if (status !== undefined) {
    fields.push(`status = $${paramIndex}`);
    values.push(status);
    paramIndex++;
  }
  if (priority !== undefined) {
    fields.push(`priority = $${paramIndex}`);
    values.push(priority);
    paramIndex++;
  }
  if (category !== undefined) {
    fields.push(`category = $${paramIndex}`);
    values.push(category || null);
    paramIndex++;
  }
  if (due_date !== undefined) {
    fields.push(`due_date = $${paramIndex}`);
    values.push(due_date || null);
    paramIndex++;
  }

  if (fields.length === 0) {
    return NextResponse.json({ error: "No fields to update" }, { status: 400 });
  }

  fields.push("updated_at = NOW()");

  const query = `UPDATE tasks SET ${fields.join(", ")} WHERE id = $${paramIndex} RETURNING *`;
  values.push(Number(id));

  const tasks = await sql(query, values);

  if (tasks.length === 0) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  return NextResponse.json(tasks[0]);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const tasks = await sql`DELETE FROM tasks WHERE id = ${Number(id)} RETURNING *`;

  if (tasks.length === 0) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
