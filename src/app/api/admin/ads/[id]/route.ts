import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyAdminToken } from '@/lib/auth-middleware'
import { writeFile, mkdir, unlink } from 'fs/promises'
import { join } from 'path'
import { v4 as uuidv4 } from 'uuid'
import { isValidImageType, isValidImageSize, getExtensionFromMimeType, MAX_IMAGE_SIZE, FORMAT_DISPLAY_NAMES } from '@/lib/image-validation'

// PUT /api/admin/ads/[id] - Update an ad
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Verify admin token
    const user = await verifyAdminToken(request)
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const adId = params.id

    // Check if ad exists
    const existingAd = await prisma.adBanner.findUnique({
      where: { id: adId }
    })

    if (!existingAd) {
      return NextResponse.json({ error: 'Ad not found' }, { status: 404 })
    }

    const formData = await request.formData()
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const clickUrl = formData.get('clickUrl') as string
    const price = parseFloat(formData.get('price') as string)
    const startDate = new Date(formData.get('startDate') as string)
    const endDate = new Date(formData.get('endDate') as string)
    const status = formData.get('status') as 'active' | 'inactive'
    const imageFile = formData.get('image') as File

    if (!title || !clickUrl || !price || !startDate || !endDate) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    let imageUrl = existingAd.imageUrl

    // Handle image upload if new image provided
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
      
      // Delete old image if it exists
      if (existingAd.imageUrl) {
        try {
          const oldImagePath = join(process.cwd(), 'public', existingAd.imageUrl)
          await unlink(oldImagePath)
        } catch (err) {
          console.log('Could not delete old image:', err)
        }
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

    const ad = await prisma.adBanner.update({
      where: { id: adId },
      data: {
        title,
        description: description || '',
        imageUrl,
        clickUrl,
        price,
        startDate,
        endDate,
        status
      }
    })

    return NextResponse.json({ ad })
  } catch (error) {
    console.error('Error updating ad:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// DELETE /api/admin/ads/[id] - Delete an ad
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Verify admin token
    const user = await verifyAdminToken(request)
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const adId = params.id

    // Check if ad exists
    const ad = await prisma.adBanner.findUnique({
      where: { id: adId }
    })

    if (!ad) {
      return NextResponse.json({ error: 'Ad not found' }, { status: 404 })
    }

    // Delete image file if it exists
    if (ad.imageUrl) {
      try {
        const imagePath = join(process.cwd(), 'public', ad.imageUrl)
        await unlink(imagePath)
      } catch (err) {
        console.log('Could not delete image file:', err)
      }
    }

    // Delete the ad
    await prisma.adBanner.delete({
      where: { id: adId }
    })

    return NextResponse.json({ 
      message: 'Ad deleted successfully',
      deletedAd: {
        id: ad.id,
        title: ad.title
      }
    })
  } catch (error) {
    console.error('Error deleting ad:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PATCH /api/admin/ads/[id]/status - Update ad status
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Verify admin token
    const user = await verifyAdminToken(request)
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const adId = params.id
    const { status } = await request.json()

    if (!status || !['active', 'inactive'].includes(status)) {
      return NextResponse.json(
        { error: 'Invalid status. Must be active or inactive' },
        { status: 400 }
      )
    }

    const ad = await prisma.adBanner.update({
      where: { id: adId },
      data: { status }
    })

    return NextResponse.json({ ad })
  } catch (error) {
    console.error('Error updating ad status:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}