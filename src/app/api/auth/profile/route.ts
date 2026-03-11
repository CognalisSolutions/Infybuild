import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getCurrentUser, hashPassword, verifyPassword } from '@/lib/auth'

export async function PATCH(request: NextRequest) {
  try {
    const authUser = getCurrentUser(request)
    if (!authUser) {
      return NextResponse.json({ success: false, error: 'Not authenticated' }, { status: 401 })
    }

    const body = await request.json()
    const { name, phone, company, gstin, address, city, state, pincode, currentPassword, newPassword } = body

    const updateData: Record<string, unknown> = {}
    if (name) updateData.name = name
    if (phone !== undefined) updateData.phone = phone
    if (company !== undefined) updateData.company = company
    if (gstin !== undefined) updateData.gstin = gstin
    if (address !== undefined) updateData.address = address
    if (city !== undefined) updateData.city = city
    if (state !== undefined) updateData.state = state
    if (pincode !== undefined) updateData.pincode = pincode

    if (currentPassword && newPassword) {
      const user = await prisma.user.findUnique({ where: { id: authUser.userId } })
      if (!user) return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 })

      const isValid = await verifyPassword(currentPassword, user.password)
      if (!isValid) return NextResponse.json({ success: false, error: 'Current password is incorrect' }, { status: 400 })

      updateData.password = await hashPassword(newPassword)
    }

    const updated = await prisma.user.update({
      where: { id: authUser.userId },
      data: updateData,
    })

    const { password: _, ...safeUser } = updated
    return NextResponse.json({ success: true, user: safeUser })
  } catch (error: unknown) {
    console.error('Profile update error:', error)
    return NextResponse.json({ success: false, error: 'Failed to update profile' }, { status: 500 })
  }
}
