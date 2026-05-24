import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const phone = searchParams.get("phone");
    const orderId = searchParams.get("id");

    const sql = getDb();

    if (orderId) {
      const rows = await sql`SELECT * FROM orders WHERE id = ${orderId}`;
      return NextResponse.json(rows[0] || null);
    }

    if (phone) {
      const rows = await sql`SELECT * FROM orders WHERE phone = ${phone} ORDER BY created_at DESC`;
      return NextResponse.json(rows);
    }

    const rows = await sql`SELECT * FROM orders ORDER BY created_at DESC`;
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch orders", details: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { customer_name, phone, email, product, details } = body;

    const id = `WCX-${Date.now().toString(36).toUpperCase()}`;
    const date = new Date().toLocaleDateString("en-IN");

    const sql = getDb();
    const rows = await sql`
      INSERT INTO orders (id, customer_name, phone, email, product, status, details, date)
      VALUES (${id}, ${customer_name}, ${phone}, ${email || null}, ${product || null}, 'received', ${details || null}, ${date})
      RETURNING *
    `;

    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create order", details: String(error) },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status } = body;

    const sql = getDb();
    const rows = await sql`
      UPDATE orders SET status = ${status} WHERE id = ${id} RETURNING *
    `;

    return NextResponse.json(rows[0]);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update order", details: String(error) },
      { status: 500 }
    );
  }
}
