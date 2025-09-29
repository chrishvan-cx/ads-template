import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyAdminToken } from '@/lib/auth-middleware'

// DELETE /api/admin/users/[id] - Delete a user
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

    const userId = params.id

    // Prevent admin from deleting themselves
    if (user.id === userId) {
      return NextResponse.json(
        { error: 'You cannot delete your own account' },
        { status: 400 }
      )
    }

    // Check if user exists
    const targetUser = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        _count: {
          select: {
            posts: true,
            comments: true
          }
        }
      }
    })

    if (!targetUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Delete user and all associated data in a transaction
    await prisma.$transaction([
      // Delete user's likes
      prisma.like.deleteMany({
        where: { userId }
      }),
      // Delete user's comments
      prisma.comment.deleteMany({
        where: { authorId: userId }
      }),
      // Delete user's posts (and their associated comments/likes)
      prisma.post.deleteMany({
        where: { authorId: userId }
      }),
      // Finally delete the user
      prisma.user.delete({
        where: { id: userId }
      })
    ])

    return NextResponse.json({ 
      message: 'User deleted successfully',
      deletedUser: {
        id: targetUser.id,
        name: targetUser.name,
        email: targetUser.email,
        postsCount: targetUser._count.posts,
        commentsCount: targetUser._count.comments
      }
    })
  } catch (error) {
    console.error('Error deleting user:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}