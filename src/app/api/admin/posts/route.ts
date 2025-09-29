import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyAdminToken } from '@/lib/auth-middleware'

// GET /api/admin/posts - Get all posts for admin
export async function GET(request: NextRequest) {
  try {
    // Verify admin token
    const user = await verifyAdminToken(request)
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const posts = await prisma.post.findMany({
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        _count: {
          select: {
            comments: true,
            likes: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    // Transform posts to include view counts and other stats
    const postsWithStats = posts.map(post => ({
      id: post.id,
      title: post.title,
      content: post.content,
      author: post.author,
      status: post.published ? 'published' : 'draft',
      createdAt: post.createdAt.toISOString(),
      updatedAt: post.updatedAt.toISOString(),
      views: post.views || 0,
      commentsCount: post._count.comments,
      likesCount: post._count.likes
    }))

    return NextResponse.json({ posts: postsWithStats })
  } catch (error) {
    console.error('Error fetching posts:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}