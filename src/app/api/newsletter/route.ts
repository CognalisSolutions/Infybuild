import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json({ success: false, error: 'Email is required' }, { status: 400 })
    }

    const existing = await prisma.newsletter.findUnique({ where: { email } })
    if (existing) {
      if (existing.isActive) {
        return NextResponse.json({ success: true, message: 'You are already subscribed!' })
      }
      await prisma.newsletter.update({ where: { email }, data: { isActive: true } })
      return NextResponse.json({ success: true, message: 'Welcome back! You have been re-subscribed.' })
    }

    await prisma.newsletter.create({ data: { email } })
    return NextResponse.json({ success: true, message: 'Subscribed successfully!' }, { status: 201 })
  } catch (error: unknown) {
    console.error('Newsletter error:', error)
    return NextResponse.json({ success: false, error: 'Failed to subscribe' }, { status: 500 })
  }
}
