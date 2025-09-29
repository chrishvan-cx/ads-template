'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Layout from '@/components/Layout'
import PostSection from '@/components/Posts/PostSection'
import styled from 'styled-components'

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`

const Header = styled.div`
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
  text-align: center;
`

const CategoryTitle = styled.h1`
  color: #2c3e50;
  margin: 0 0 10px 0;
  font-size: 36px;
  font-weight: 700;
`

const CategoryDescription = styled.p`
  color: #7f8c8d;
  margin: 0;
  font-size: 18px;
  line-height: 1.6;
`

const PostStats = styled.div`
  color: #6c757d;
  font-size: 14px;
  margin-top: 15px;
`

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 60px 20px;
  color: #6c757d;
  font-size: 18px;
`

const ErrorContainer = styled.div`
  background: #f8d7da;
  color: #721c24;
  padding: 20px;
  border-radius: 8px;
  margin: 20px 0;
  border: 1px solid #f5c6cb;
  text-align: center;
`

const BackLink = styled.a`
  display: inline-block;
  color: #007bff;
  text-decoration: none;
  margin-bottom: 20px;
  font-weight: 500;
  
  &:hover {
    text-decoration: underline;
  }
`

interface Post {
  id: string
  title: string
  content: string
  type: 'NORMAL' | 'VIP'
  views: number
  createdAt: string
  author: {
    id: string
    name: string
  }
  _count: {
    comments: number
    likes: number
  }
}

interface Category {
  id: string
  name: string
  slug: string
  description: string
}

interface CategoryData {
  category: Category
  posts: Post[]
  pagination: {
    page: number
    limit: number
    totalPosts: number
    totalPages: number
    hasNextPage: boolean
    hasPrevPage: boolean
  }
}

export default function CategoryPage() {
  const params = useParams()
  const [categoryData, setCategoryData] = useState<CategoryData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCategoryData = async () => {
      if (!params.slug) return

      try {
        const response = await fetch(`/api/categories/${params.slug}`)
        
        if (!response.ok) {
          if (response.status === 404) {
            setError('Category not found')
          } else {
            setError('Failed to fetch category data')
          }
          return
        }
        
        const data = await response.json()
        setCategoryData(data)
      } catch (error) {
        console.error('Error fetching category data:', error)
        setError('Failed to load category')
      } finally {
        setLoading(false)
      }
    }

    fetchCategoryData()
  }, [params.slug])

  if (loading) {
    return (
      <Layout>
        <Container>
          <LoadingContainer>
            Loading category...
          </LoadingContainer>
        </Container>
      </Layout>
    )
  }

  if (error) {
    return (
      <Layout>
        <Container>
          <BackLink href="/">← Back to Home</BackLink>
          <ErrorContainer>
            <h3>Error</h3>
            <p>{error}</p>
          </ErrorContainer>
        </Container>
      </Layout>
    )
  }

  if (!categoryData) {
    return (
      <Layout>
        <Container>
          <BackLink href="/">← Back to Home</BackLink>
          <ErrorContainer>
            <h3>Category not found</h3>
            <p>The requested category does not exist.</p>
          </ErrorContainer>
        </Container>
      </Layout>
    )
  }

  const { category, posts, pagination } = categoryData

  return (
    <Layout>
      <Container>
        <BackLink href="/">← Back to Home</BackLink>
        
        <Header>
          <CategoryTitle>{category.name}</CategoryTitle>
          {category.description && (
            <CategoryDescription>{category.description}</CategoryDescription>
          )}
          <PostStats>
            {pagination.totalPosts} post{pagination.totalPosts !== 1 ? 's' : ''} in this category
          </PostStats>
        </Header>

        {posts.length > 0 ? (
          <PostSection 
            title={`Posts in ${category.name}`}
            posts={posts}
            variant="normal"
          />
        ) : (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6c757d' }}>
            No posts found in this category yet.
          </div>
        )}
      </Container>
    </Layout>
  )
}