import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const skip = (page - 1) * limit

    // First, get the category
    const category = await prisma.category.findUnique({
      where: {
        slug: slug,
      },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
      },
    })

    if (!category) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      )
    }

    // Get posts for this category
    const [posts, totalPosts] = await Promise.all([
      prisma.post.findMany({
        where: {
          categoryId: category.id,
          published: true,
        },
        select: {
          id: true,
          title: true,
          content: true,
          type: true,
          views: true,
          createdAt: true,
          author: {
            select: {
              id: true,
              name: true,
            },
          },
          _count: {
            select: {
              comments: true,
              likes: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip: skip,
        take: limit,
      }),
      prisma.post.count({
        where: {
          categoryId: category.id,
          published: true,
        },
      }),
    ])

    const totalPages = Math.ceil(totalPosts / limit)

    return NextResponse.json({
      category,
      posts,
      pagination: {
        page,
        limit,
        totalPosts,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    })
  } catch (error) {
    console.error('Error fetching category posts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch category posts' },
      { status: 500 }
    )
  }
}