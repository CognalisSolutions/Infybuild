import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'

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

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where, include: { quote: { include: { items: true } } },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit, take: limit,
      }),
      prisma.order.count({ where }),
    ])

    return NextResponse.json({ success: true, data: orders, total, page, limit, totalPages: Math.ceil(total / limit) })
  } catch (error: unknown) {
    console.error('Orders fetch error:', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch orders' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const authUser = getCurrentUser(request)
    if (!authUser) return NextResponse.json({ success: false, error: 'Not authenticated' }, { status: 401 })

    const { quoteId, shippingAddress } = await request.json()
    if (!quoteId) return NextResponse.json({ success: false, error: 'Quote ID is required' }, { status: 400 })

    const quote = await prisma.quote.findFirst({ where: { id: quoteId, userId: authUser.userId } })
    if (!quote) return NextResponse.json({ success: false, error: 'Quote not found' }, { status: 404 })

    const orderNumber = `IBO-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`
    const estimatedDelivery = new Date()
    estimatedDelivery.setDate(estimatedDelivery.getDate() + 15)

    const order = await prisma.order.create({
      data: {
        userId: authUser.userId, quoteId: quote.id, orderNumber,
        status: 'CONFIRMED', totalAmount: quote.totalAmount,
        currency: 'INR', shippingAddress: shippingAddress || null,
        estimatedDelivery,
      },
      include: { quote: { include: { items: true } } },
    })

    await prisma.quote.update({ where: { id: quoteId }, data: { status: 'ACCEPTED' } })

    return NextResponse.json({ success: true, data: order }, { status: 201 })
  } catch (error: unknown) {
    console.error('Order creation error:', error)
    return NextResponse.json({ success: false, error: 'Failed to create order' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const authUser = getCurrentUser(request)
    if (!authUser) return NextResponse.json({ success: false, error: 'Not authenticated' }, { status: 401 })

    const { orderId, status, trackingNumber } = await request.json()
    if (!orderId || !status) return NextResponse.json({ success: false, error: 'Order ID and status required' }, { status: 400 })

    const validStatuses = ['PENDING','CONFIRMED','IN_PRODUCTION','QUALITY_CHECK','SHIPPED','DELIVERED','CANCELLED']
    if (!validStatuses.includes(status)) return NextResponse.json({ success: false, error: 'Invalid status' }, { status: 400 })

    const updateData: Record<string, unknown> = { status }
    if (trackingNumber) updateData.trackingNumber = trackingNumber

    const order = await prisma.order.update({
      where: { id: orderId }, data: updateData,
      include: { quote: { include: { items: true } } },
    })

    return NextResponse.json({ success: true, data: order })
  } catch (error: unknown) {
    console.error('Order update error:', error)
    return NextResponse.json({ success: false, error: 'Failed to update order' }, { status: 500 })
  }
}
