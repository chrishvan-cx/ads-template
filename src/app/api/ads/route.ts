import { NextRequest, NextResponse } from 'next/server'
import { getAdsByPosition, getActiveAds } from '@/lib/database'
import { AdPosition } from '@prisma/client'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const position = searchParams.get('position')

    let ads
    if (position && Object.values(AdPosition).includes(position as AdPosition)) {
      ads = await getAdsByPosition(position as AdPosition)
    } else {
      ads = await getActiveAds()
    }

    return NextResponse.json(ads)
  } catch (error) {
    console.error('Error fetching ads:', error)
    return NextResponse.json(
      { error: 'Failed to fetch ads' },
      { status: 500 }
    )
  }
}