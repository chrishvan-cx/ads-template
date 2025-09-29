import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyAdminToken } from '@/lib/auth-middleware'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { v4 as uuidv4 } from 'uuid'
import { isValidImageType, isValidImageSize, getExtensionFromMimeType, MAX_IMAGE_SIZE, FORMAT_DISPLAY_NAMES } from '@/lib/image-validation'

// GET /api/admin/ads - Get all ads
export async function GET(request: NextRequest) {
  try {
    // Verify admin token
    const user = await verifyAdminToken(request)
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const ads = await prisma.adBanner.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    })

    // Transform ads to include calculated status (expired)
    const adsWithStatus = ads.map(ad => {
      const now = new Date()
      const endDate = new Date(ad.endDate)
      const status = endDate < now ? 'expired' : ad.status
      
      return {
        id: ad.id,
        title: ad.title,
        description: ad.description,
        imageUrl: ad.imageUrl,
        clickUrl: ad.clickUrl,
        status,
        price: ad.price,
        startDate: ad.startDate.toISOString(),
        endDate: ad.endDate.toISOString(),
        clicks: ad.clicks,
        impressions: ad.impressions,
        createdAt: ad.createdAt.toISOString()
      }
    })

    return NextResponse.json({ ads: adsWithStatus })
  } catch (error) {
    console.error('Error fetching ads:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/admin/ads - Create new ad
export async function POST(request: NextRequest) {
  console.log('🚀 POST /api/admin/ads - Starting ad creation')
  try {
    console.log('🔐 Verifying admin token...')
    // Verify admin token
    const user = await verifyAdminToken(request)
    console.log('👤 User verification result:', user ? `User: ${user.email}, Role: ${user.role}` : 'No user')
    
    if (!user || user.role !== 'ADMIN') {
      console.log('❌ Authorization failed - user role:', user?.role)
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }
    
    console.log('✅ Admin verification successful')

    console.log('📄 Parsing form data...')
    const formData = await request.formData()
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const clickUrl = formData.get('clickUrl') as string
    const price = parseFloat(formData.get('price') as string)
    const startDate = new Date(formData.get('startDate') as string)
    const endDate = new Date(formData.get('endDate') as string)
    const status = formData.get('status') as 'active' | 'inactive'
    const imageFile = formData.get('image') as File
    
    console.log('📝 Form data parsed:', {
      title,
      description: description?.substring(0, 50) + '...',
      clickUrl,
      price,
      startDate: startDate?.toString(),
      endDate: endDate?.toString(),
      status,
      imageFile: imageFile ? `${imageFile.name} (${imageFile.size} bytes)` : 'No file'
    })

    if (!title || !clickUrl || !price || !startDate || !endDate) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    let imageUrl: string | null = null

    // Handle image upload
    if (imageFile && imageFile.size > 0) {
      // Validate file type
      if (!isValidImageType(imageFile.type)) {
        return NextResponse.json(
          { error: `Invalid file type. Only ${FORMAT_DISPLAY_NAMES} are allowed.` },
          { status: 400 }
        )
      }
      
      // Validate file size
      if (!isValidImageSize(imageFile.size)) {
        return NextResponse.json(
          { error: `File size too large. Maximum size is ${Math.round(MAX_IMAGE_SIZE / (1024 * 1024))}MB.` },
          { status: 400 }
        )
      }
      
      const bytes = await imageFile.arrayBuffer()
      const buffer = Buffer.from(bytes)

      // Create unique filename with proper extension mapping
      const originalExtension = imageFile.name.split('.').pop()
      const fileExtension = getExtensionFromMimeType(imageFile.type, originalExtension)
      const filename = `${uuidv4()}.${fileExtension}`
      const uploadDir = join(process.cwd(), 'public', 'uploads', 'ads')
      
      // Ensure upload directory exists
      await mkdir(uploadDir, { recursive: true })
      
      // Save file
      const filepath = join(uploadDir, filename)
      await writeFile(filepath, buffer)
      
      imageUrl = `/uploads/ads/${filename}`
    }

    console.log('💾 Creating ad in database with data:', {
      title,
      description: description || '',
      imageUrl,
      clickUrl,
      price,
      startDate: startDate?.toString(),
      endDate: endDate?.toString(),
      status
    })
    
    const ad = await prisma.adBanner.create({
      data: {
        title,
        description: description || '',
        imageUrl,
        clickUrl,
        price,
        startDate,
        endDate,
        status,
        clicks: 0,
        impressions: 0
      }
    })
    
    console.log('✅ Ad created successfully with ID:', ad.id)

    return NextResponse.json({ ad }, { status: 201 })
  } catch (error) {
    console.error('😱 ERROR creating ad:')
    console.error('Error name:', error.name)
    console.error('Error message:', error.message)
    console.error('Error stack:', error.stack)
    console.error('Full error object:', error)
    
    return NextResponse.json(
      { 
        error: 'Internal server error',
        details: error.message,
        type: error.name
      },
      { status: 500 }
    )
  }
}