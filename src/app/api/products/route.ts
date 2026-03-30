import { NextResponse } from 'next/server'
import sql from '@/lib/db'

export async function GET() {
  try {
    const products = await sql`SELECT * FROM products ORDER BY created_at DESC`
    return NextResponse.json(products)
  } catch {
    return NextResponse.json({ error: 'DB error' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  const { name, description, price, stock, image_url } = await req.json()
  try {
    const [product] = await sql`
      INSERT INTO products (name, description, price, stock, image_url)
      VALUES (${name}, ${description}, ${price}, ${stock}, ${image_url})
      RETURNING *
    `
    return NextResponse.json(product)
  } catch {
    return NextResponse.json({ error: 'DB error' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  await sql`DELETE FROM products WHERE id = ${id}`
  return NextResponse.json({ ok: true })
}
