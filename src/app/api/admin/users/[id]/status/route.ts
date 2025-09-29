import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyAdminToken } from '@/lib/auth-middleware'

// PATCH /api/admin/users/[id]/status - Update user status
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

    const userId = params.id
    const { status } = await request.json()

    if (!status || !['active', 'suspended', 'banned'].includes(status)) {
      return NextResponse.json(
        { error: 'Invalid status. Must be active, suspended, or banned' },
        { status: 400 }
      )
    }

    // Prevent admin from changing their own status
    if (user.id === userId) {
      return NextResponse.json(
        { error: 'You cannot change your own status' },
        { status: 400 }
      )
    }

    // Check if user exists
    const targetUser = await prisma.user.findUnique({
      where: { id: userId }
    })

    if (!targetUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { status },
      select: {
        id: true,
        name: true,
        email: true,
        status: true
      }
    })

    return NextResponse.json({ 
      user: updatedUser,
      message: `User status updated to ${status}`
    })
  } catch (error) {
    console.error('Error updating user status:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}