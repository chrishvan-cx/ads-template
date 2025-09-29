'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Layout from '@/components/Layout'
import styled from 'styled-components'

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`

const Header = styled.div`
  text-align: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 60px 30px;
  border-radius: 12px;
  margin-bottom: 40px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`

const SiteTitle = styled.h1`
  font-size: 48px;
  font-weight: 800;
  margin: 0 0 15px 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
`

const SiteSubtitle = styled.p`
  font-size: 20px;
  margin: 0;
  opacity: 0.9;
  font-weight: 300;
`

const CategoriesTable = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 1px solid #e9ecef;
`

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: #f8f9fa;
  border-bottom: 2px solid #dee2e6;
  font-weight: 600;
  color: #495057;
`

const HeaderCell = styled.div`
  padding: 20px 30px;
  font-size: 18px;
  
  &:first-child {
    border-right: 1px solid #dee2e6;
  }
`

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-bottom: 1px solid #e9ecef;
  transition: all 0.3s ease;
  
  &:hover {
    background: #f8f9fa;
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }
  
  &:last-child {
    border-bottom: none;
  }
`

const TableCell = styled.div`
  padding: 25px 30px;
  
  &:first-child {
    border-right: 1px solid #e9ecef;
  }
`

const CategoryLink = styled(Link)`
  color: #007bff;
  text-decoration: none;
  font-size: 20px;
  font-weight: 600;
  display: block;
  transition: all 0.3s ease;
  
  &:hover {
    color: #0056b3;
    text-decoration: underline;
  }
`

const CategoryDescription = styled.p`
  color: #6c757d;
  margin: 8px 0 0 0;
  font-size: 14px;
  line-height: 1.4;
`

const PostLink = styled(Link)`
  color: #28a745;
  text-decoration: none;
  font-size: 18px;
  font-weight: 500;
  display: block;
  transition: all 0.3s ease;
  
  &:hover {
    color: #1e7e34;
    text-decoration: underline;
  }
`

const PostCount = styled.span`
  color: #6c757d;
  font-size: 12px;
  margin-top: 8px;
  display: block;
`

const NoPostText = styled.div`
  color: #6c757d;
  font-style: italic;
  font-size: 16px;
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

interface Category {
  id: string
  name: string
  slug: string
  description: string
  firstPost: {
    id: string
    title: string
    createdAt: string
  } | null
  postCount: number
}

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/categories')
        if (!response.ok) {
          throw new Error('Failed to fetch categories')
        }
        const data = await response.json()
        setCategories(data)
      } catch (error) {
        console.error('Error fetching categories:', error)
        setError('Failed to load categories')
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  if (loading) {
    return (
      <Layout>
        <Container>
          <LoadingContainer>
            Loading categories...
          </LoadingContainer>
        </Container>
      </Layout>
    )
  }

  if (error) {
    return (
      <Layout>
        <Container>
          <ErrorContainer>
            <h3>Error</h3>
            <p>{error}</p>
          </ErrorContainer>
        </Container>
      </Layout>
    )
  }

  return (
    <Layout>
      <Container>
        <Header>
          <SiteTitle>Game Private 2025</SiteTitle>
          <SiteSubtitle>Your Ultimate Gaming & Tech Content Hub</SiteSubtitle>
        </Header>

        <CategoriesTable>
          <TableHeader>
            <HeaderCell>📂 Category</HeaderCell>
            <HeaderCell>📄 Latest Post</HeaderCell>
          </TableHeader>
          
          {categories.length > 0 ? (
            categories.map((category) => (
              <TableRow key={category.id}>
                <TableCell>
                  <CategoryLink href={`/category/${category.slug}`}>
                    {category.name}
                  </CategoryLink>
                  {category.description && (
                    <CategoryDescription>
                      {category.description}
                    </CategoryDescription>
                  )}
                  <PostCount>
                    {category.postCount} post{category.postCount !== 1 ? 's' : ''}
                  </PostCount>
                </TableCell>
                
                <TableCell>
                  {category.firstPost ? (
                    <PostLink href={`/post/${category.firstPost.id}`}>
                      {category.firstPost.title}
                    </PostLink>
                  ) : (
                    <NoPostText>No posts yet</NoPostText>
                  )}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell style={{ textAlign: 'center', gridColumn: '1 / -1' }}>
                <NoPostText>No categories found</NoPostText>
              </TableCell>
            </TableRow>
          )}
        </CategoriesTable>
      </Container>
    </Layout>
  )
}
