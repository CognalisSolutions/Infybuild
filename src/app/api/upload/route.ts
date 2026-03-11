import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { v4 as uuidv4 } from 'uuid'
import { prisma } from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'

const ALLOWED_TYPES = ['.stl', '.step', '.stp', '.iges', '.igs', '.obj', '.3mf', '.dxf', '.dwg', '.pdf']
const MAX_SIZE = 50 * 1024 * 1024

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null

    if (!file) {
      return NextResponse.json({ success: false, error: 'No file provided' }, { status: 400 })
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json({ success: false, error: 'File too large. Max 50MB.' }, { status: 400 })
    }

    const ext = '.' + file.name.split('.').pop()?.toLowerCase()
    if (!ALLOWED_TYPES.includes(ext)) {
      return NextResponse.json({ success: false, error: `File type ${ext} not supported. Allowed: ${ALLOWED_TYPES.join(', ')}` }, { status: 400 })
    }

    const uploadDir = join(process.cwd(), 'uploads')
    await mkdir(uploadDir, { recursive: true })

    const uniqueName = `${uuidv4()}${ext}`
    const filePath = join(uploadDir, uniqueName)
    const bytes = await file.arrayBuffer()
    await writeFile(filePath, Buffer.from(bytes))

    const authUser = getCurrentUser(request)

    let upload = null
    if (authUser) {
      upload = await prisma.upload.create({
        data: {
          userId: authUser.userId,
          fileName: uniqueName,
          originalName: file.name,
          fileSize: file.size,
          fileType: file.type || ext,
          filePath: `/uploads/${uniqueName}`,
        },
      })
    }

    return NextResponse.json({
      success: true,
      file: {
        id: upload?.id || uuidv4(),
        fileName: uniqueName,
        originalName: file.name,
        fileSize: file.size,
        fileType: file.type || ext,
        filePath: `/uploads/${uniqueName}`,
      },
    }, { status: 201 })
  } catch (error: unknown) {
    console.error('Upload error:', error)
    return NextResponse.json({ success: false, error: 'Upload failed' }, { status: 500 })
  }
}
