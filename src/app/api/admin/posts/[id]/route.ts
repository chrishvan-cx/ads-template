import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyAdminToken } from '@/lib/auth-middleware'

// DELETE /api/admin/posts/[id] - Delete a post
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

    const postId = params.id

    // Check if post exists
    const post = await prisma.post.findUnique({
      where: { id: postId },
      include: {
        author: {
          select: { id: true, name: true }
        }
      }
    })

    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 })
    }

    // Delete associated data first (comments, likes, etc.)
    await prisma.$transaction([
      // Delete comments
      prisma.comment.deleteMany({
        where: { postId }
      }),
      // Delete likes
      prisma.like.deleteMany({
        where: { postId }
      }),
      // Delete the post itself
      prisma.post.delete({
        where: { id: postId }
      })
    ])

    return NextResponse.json({ 
      message: 'Post deleted successfully',
      deletedPost: {
        id: post.id,
        title: post.title,
        author: post.author.name
      }
    })
  } catch (error) {
    console.error('Error deleting post:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}