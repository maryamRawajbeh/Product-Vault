import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''
    const page = parseInt(searchParams.get('page') || '1')
    const limit = 8
    const skip = (page - 1) * limit

    const where = search
      ? { OR: [{ name: { contains: search } }, { description: { contains: search } }] }
      : {}

    const [products, total] = await Promise.all([
      prisma.product.findMany({ where, orderBy: { createdAt: 'desc' }, skip, take: limit }),
      prisma.product.count({ where }),
    ])

    return NextResponse.json({ products, total, page, totalPages: Math.ceil(total / limit) })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, price, description } = await request.json()

    if (!name || !price || !description)
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })

    if (isNaN(parseFloat(price)) || parseFloat(price) <= 0)
      return NextResponse.json({ error: 'Price must be a positive number' }, { status: 400 })

    const product = await prisma.product.create({
      data: { name: name.trim(), price: parseFloat(price), description: description.trim() },
    })

    return NextResponse.json(product, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 })
  }
}