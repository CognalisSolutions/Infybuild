import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { verifyPassword, generateToken } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ success: false, error: 'Email and password are required' }, { status: 400 })
    }

    const user = await prisma.user.findUnique({ where: { email }, include: { partner: true } })
    if (!user) {
      return NextResponse.json({ success: false, error: 'Invalid email or password' }, { status: 401 })
    }

    if (user.role !== 'PARTNER' || !user.partner) {
      return NextResponse.json({ success: false, error: 'Account is not registered as a manufacturing partner' }, { status: 403 })
    }

    const isValid = await verifyPassword(password, user.password)
    if (!isValid) {
      return NextResponse.json({ success: false, error: 'Invalid email or password' }, { status: 401 })
    }

    const token = generateToken({ userId: user.id, email: user.email, role: user.role })

    return NextResponse.json({
      success: true,
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role, company: user.company },
      partner: {
        id: user.partner.id,
        companyName: user.partner.companyName,
        isVerified: user.partner.isVerified,
        capabilities: user.partner.capabilities,
        rating: user.partner.rating,
        totalOrders: user.partner.totalOrders,
      },
    })
  } catch (error: unknown) {
    console.error('Partner login error:', error)
    return NextResponse.json({ success: false, error: 'Login failed' }, { status: 500 })
  }
}
