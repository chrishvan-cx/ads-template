import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyAdminToken } from '@/lib/auth-middleware'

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

    // Check if ad exists
    const existingAd = await prisma.adBanner.findUnique({
      where: { id: adId }
    })

    if (!existingAd) {
      return NextResponse.json({ error: 'Ad not found' }, { status: 404 })
    }

    const ad = await prisma.adBanner.update({
      where: { id: adId },
      data: { status }
    })

    return NextResponse.json({ 
      ad: {
        id: ad.id,
        title: ad.title,
        status: ad.status
      }
    })
  } catch (error) {
    console.error('Error updating ad status:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}