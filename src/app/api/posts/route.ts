import { NextRequest, NextResponse } from 'next/server'
import { getVipPosts, getNormalPosts, getAllPosts, createPost } from '@/lib/database'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { PostType } from '@prisma/client'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')

    let posts
    if (type === 'vip') {
      posts = await getVipPosts()
    } else if (type === 'normal') {
      posts = await getNormalPosts()
    } else {
      posts = await getAllPosts()
    }

    return NextResponse.json(posts)
  } catch (error) {
    console.error('Error fetching posts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }


    const body = await request.json()
    const { title, content, type } = body

    // Validation
    if (!title?.trim()) {
      return NextResponse.json(
        { error: 'Title is required' },
        { status: 400 }
      )
    }

    if (!content?.trim()) {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      )
    }

    // Validate post type
    const postType = type && Object.values(PostType).includes(type) ? type : PostType.NORMAL

    // Create the post
    const newPost = await createPost({
      title: title.trim(),
      content: content.trim(),
      authorId: session.user.id,
      type: postType,
    })

    return NextResponse.json(newPost, { status: 201 })
  } catch (error) {
    console.error('Error creating post:', error)
    return NextResponse.json(
      { error: 'Failed to create post' },
      { status: 500 }
    )
  }
}
