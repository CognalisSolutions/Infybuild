import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, company, message, type } = await request.json()

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, error: 'Name, email and message are required' }, { status: 400 })
    }

    const inquiry = await prisma.contactInquiry.create({
      data: {
        name, email, phone: phone || null, company: company || null,
        message, type: type || 'GENERAL',
      },
    })

    return NextResponse.json({ success: true, message: 'Your inquiry has been submitted successfully. We will get back to you within 24 hours.', id: inquiry.id }, { status: 201 })
  } catch (error: unknown) {
    console.error('Contact error:', error)
    return NextResponse.json({ success: false, error: 'Failed to submit inquiry' }, { status: 500 })
  }
}
