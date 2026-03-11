import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { hashPassword, generateToken } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, password, phone, company, gstin, address, city, state, pincode, role,
            companyName, capabilities, materials, certifications, location, description } = body

    if (!name || !email || !password) {
      return NextResponse.json({ success: false, error: 'Name, email and password are required' }, { status: 400 })
    }

    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json({ success: false, error: 'Email already registered' }, { status: 409 })
    }

    const hashedPassword = await hashPassword(password)

    const user = await prisma.user.create({
      data: {
        name, email, password: hashedPassword, phone: phone || null,
        company: company || companyName || null, gstin: gstin || null,
        address: address || null, city: city || null,
        state: state || 'Telangana', pincode: pincode || null,
        role: role === 'PARTNER' ? 'PARTNER' : 'CUSTOMER',
      },
    })

    if (role === 'PARTNER' && companyName) {
      await prisma.partner.create({
        data: {
          userId: user.id,
          companyName: companyName || company || name,
          description: description || null,
          capabilities: Array.isArray(capabilities) ? capabilities.join(',') : (capabilities || 'CNC_MACHINING'),
          materials: Array.isArray(materials) ? materials.join(',') : (materials || null),
          certifications: Array.isArray(certifications) ? certifications.join(',') : (certifications || null),
          location: location || address || null,
          city: city || null,
          state: state || 'Telangana',
          pincode: pincode || null,
        },
      })
    }

    const token = generateToken({ userId: user.id, email: user.email, role: user.role })

    return NextResponse.json({
      success: true,
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role, company: user.company },
    }, { status: 201 })
  } catch (error: unknown) {
    console.error('Registration error:', error)
    return NextResponse.json({ success: false, error: 'Registration failed' }, { status: 500 })
  }
}
