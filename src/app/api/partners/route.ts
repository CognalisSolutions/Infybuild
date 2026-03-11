import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const authUser = getCurrentUser(request)
    if (!authUser) return NextResponse.json({ success: false, error: 'Not authenticated' }, { status: 401 })

    if (authUser.role === 'PARTNER') {
      const partner = await prisma.partner.findUnique({
        where: { userId: authUser.userId },
        include: { user: { select: { name: true, email: true, phone: true } } },
      })
      return NextResponse.json({ success: true, data: partner })
    }

    const partners = await prisma.partner.findMany({
      where: { isVerified: true },
      include: { user: { select: { name: true, email: true } } },
      orderBy: { rating: 'desc' },
    })
    return NextResponse.json({ success: true, data: partners })
  } catch (error: unknown) {
    console.error('Partners error:', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch partners' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const authUser = getCurrentUser(request)
    if (!authUser || authUser.role !== 'PARTNER') {
      return NextResponse.json({ success: false, error: 'Not authorized' }, { status: 403 })
    }

    const body = await request.json()
    const { capabilities, materials, certifications, description, companyName } = body

    const updateData: Record<string, unknown> = {}
    if (capabilities) updateData.capabilities = Array.isArray(capabilities) ? capabilities.join(',') : capabilities
    if (materials) updateData.materials = Array.isArray(materials) ? materials.join(',') : materials
    if (certifications) updateData.certifications = Array.isArray(certifications) ? certifications.join(',') : certifications
    if (description) updateData.description = description
    if (companyName) updateData.companyName = companyName

    const partner = await prisma.partner.update({ where: { userId: authUser.userId }, data: updateData })
    return NextResponse.json({ success: true, data: partner })
  } catch (error: unknown) {
    console.error('Partner update error:', error)
    return NextResponse.json({ success: false, error: 'Failed to update partner' }, { status: 500 })
  }
}
