import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import productsJson from "@/data/products.json";

export async function GET() {
  try {
    const sql = getDb();
    const rows = await sql`SELECT * FROM products ORDER BY created_at DESC`;
    return NextResponse.json(rows);
  } catch {
    return NextResponse.json(productsJson);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, category, price, description, image, featured } = body;

    const sql = getDb();
    const rows = await sql`
      INSERT INTO products (name, category, price, description, image, featured)
      VALUES (${name}, ${category}, ${price}, ${description}, ${image || null}, ${featured || false})
      RETURNING *
    `;

    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create product", details: String(error) },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, name, category, price, description, image, featured } = body;

    const sql = getDb();
    const rows = await sql`
      UPDATE products 
      SET name = ${name}, category = ${category}, price = ${price}, 
          description = ${description}, image = ${image || null}, featured = ${featured || false}
      WHERE id = ${id}
      RETURNING *
    `;

    return NextResponse.json(rows[0]);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update product", details: String(error) },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "ID required" }, { status: 400 });
    }

    const sql = getDb();
    await sql`DELETE FROM products WHERE id = ${id}`;

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete product", details: String(error) },
      { status: 500 }
    );
  }
}
