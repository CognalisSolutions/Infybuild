import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'

const processBasePrices: Record<string, number> = {
  CNC_MACHINING: 1500, PRINTING_3D: 500, SHEET_METAL: 800,
  INJECTION_MOULDING: 50000, DIE_CASTING: 2000, VACUUM_CASTING: 3000, COMPRESSION_MOULDING: 1800,
}

const materialMultipliers: Record<string, number> = {
  'Titanium Grade 5': 3, 'PEEK': 2.5, 'Inconel': 3.5, 'SS 316': 1.4, 'SS 316L': 1.4,
  'Aluminium 7075': 1.3, 'Copper': 1.5, 'Brass': 1.3, 'ABS': 0.7, 'Nylon 6': 0.8,
  'PA12 Nylon': 0.9, 'POM/Delrin': 0.8, 'Polycarbonate': 0.85, 'default': 1,
}

function getLeadTime(process: string): number {
  const times: Record<string, number> = {
    CNC_MACHINING: 7, PRINTING_3D: 5, SHEET_METAL: 8,
    INJECTION_MOULDING: 38, DIE_CASTING: 15, VACUUM_CASTING: 12, COMPRESSION_MOULDING: 15,
  }
  return times[process] || 10
}

function calculatePrice(process: string, material: string, quantity: number, finish?: string): { unitPrice: number; totalPrice: number } {
  const base = processBasePrices[process] || 1500
  const matMult = materialMultipliers[material] || materialMultipliers['default']
  let finishMult = 1
  if (finish && finish !== 'As machined' && finish !== 'As printed' && finish !== 'Raw') {
    if (finish.includes('Anodized Type III') || finish.includes('Electropolished')) finishMult = 1.3
    else if (finish.includes('Anodized') || finish.includes('Powder coated')) finishMult = 1.2
    else finishMult = 1.1
  }

  let discountMult = 1
  if (quantity >= 500) discountMult = 0.7
  else if (quantity >= 100) discountMult = 0.8
  else if (quantity >= 50) discountMult = 0.85
  else if (quantity >= 10) discountMult = 0.9

  const unitPrice = Math.round(base * matMult * finishMult * discountMult)
  const totalPrice = unitPrice * quantity
  return { unitPrice, totalPrice }
}

export async function GET(request: NextRequest) {
  try {
    const authUser = getCurrentUser(request)
    if (!authUser) return NextResponse.json({ success: false, error: 'Not authenticated' }, { status: 401 })

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    const where: Record<string, unknown> = { userId: authUser.userId }
    if (status) where.status = status

    const [quotes, total] = await Promise.all([
      prisma.quote.findMany({
        where, include: { items: true },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit, take: limit,
      }),
      prisma.quote.count({ where }),
    ])

    return NextResponse.json({ success: true, data: quotes, total, page, limit, totalPages: Math.ceil(total / limit) })
  } catch (error: unknown) {
    console.error('Quotes fetch error:', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch quotes' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const authUser = getCurrentUser(request)
    if (!authUser) return NextResponse.json({ success: false, error: 'Not authenticated' }, { status: 401 })

    const { items, notes } = await request.json()
    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ success: false, error: 'At least one item is required' }, { status: 400 })
    }

    const quoteNumber = `IB-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`

    let totalAmount = 0
    const quoteItems = items.map((item: { fileName: string; fileUrl?: string; process: string; material: string; finish?: string; quantity: number; specs?: string }) => {
      const { unitPrice, totalPrice } = calculatePrice(item.process, item.material, item.quantity || 1, item.finish)
      totalAmount += totalPrice
      return {
        fileName: item.fileName, fileUrl: item.fileUrl || null,
        process: item.process, material: item.material, finish: item.finish || null,
        quantity: item.quantity || 1, unitPrice, totalPrice,
        leadTimeDays: getLeadTime(item.process), specs: item.specs || null,
      }
    })

    const quote = await prisma.quote.create({
      data: {
        userId: authUser.userId, quoteNumber, status: 'QUOTED',
        totalAmount, currency: 'INR', notes: notes || null,
        items: { create: quoteItems },
      },
      include: { items: true },
    })

    return NextResponse.json({ success: true, data: quote }, { status: 201 })
  } catch (error: unknown) {
    console.error('Quote creation error:', error)
    return NextResponse.json({ success: false, error: 'Failed to create quote' }, { status: 500 })
  }
}
