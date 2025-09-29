'use client'

import { useParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import styled from 'styled-components'
import Layout from '@/components/Layout'
import Link from 'next/link'

const Article = styled.article`
  max-width: 800px;
  margin: 40px auto;
  padding: 32px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`

const BackLink = styled(Link)`
  display: inline-block;
  color: #007bff;
  text-decoration: none;
  margin-bottom: 24px;
  font-weight: 500;
  
  &:hover {
    text-decoration: underline;
  }
  
  &::before {
    content: '← ';
  }
`

const PostHeader = styled.header`
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid #e1e1e1;
`

const PostTitle = styled.h1`
  font-size: 32px;
  font-weight: bold;
  color: #333;
  margin-bottom: 16px;
  line-height: 1.2;
`

const PostMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  color: #666;
  font-size: 14px;
  flex-wrap: wrap;
`

const AuthorName = styled.span`
  font-weight: 600;
  color: #007bff;
`

const PostDate = styled.span`
  &::before {
    content: '•';
    margin-right: 8px;
  }
`

const PostType = styled.span<{ $isVip: boolean }>`
  background: ${props => props.$isVip 
    ? 'linear-gradient(45deg, #FFD700, #FFA500)' 
    : '#e9ecef'
  };
  color: ${props => props.$isVip ? '#000' : '#666'};
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
  text-transform: uppercase;
  
  &::before {
    content: ${props => props.$isVip ? '"👑 "' : '""'};
  }
`

const PostContent = styled.div`
  line-height: 1.7;
  font-size: 16px;
  color: #333;
  
  h1, h2, h3, h4, h5, h6 {
    margin-top: 32px;
    margin-bottom: 16px;
    color: #333;
    font-weight: 600;
  }
  
  h1 { font-size: 28px; }
  h2 { font-size: 24px; }
  h3 { font-size: 20px; }
  h4 { font-size: 18px; }
  
  p {
    margin-bottom: 16px;
  }
  
  ul, ol {
    margin-bottom: 16px;
    padding-left: 24px;
  }
  
  li {
    margin-bottom: 8px;
  }
  
  code {
    background: #f8f9fa;
    padding: 2px 6px;
    border-radius: 4px;
    font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
    font-size: 14px;
  }
  
  blockquote {
    border-left: 4px solid #007bff;
    padding-left: 16px;
    margin: 24px 0;
    font-style: italic;
    color: #666;
  }
  
  strong {
    font-weight: 600;
  }
`

const NotFound = styled.div`
  text-align: center;
  padding: 80px 20px;
  
  h1 {
    font-size: 48px;
    color: #333;
    margin-bottom: 16px;
  }
  
  p {
    font-size: 18px;
    color: #666;
    margin-bottom: 32px;
  }
`

const NotFoundButton = styled(Link)`
  display: inline-block;
  background: #007bff;
  color: white;
  padding: 12px 24px;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 600;
  transition: background-color 0.2s ease;
  
  &:hover {
    background: #0056b3;
  }
`

export default function PostDetail() {
  const params = useParams()
  const postId = params?.id as string
  const [post, setPost] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`/api/posts/${postId}`)
        if (response.ok) {
          const fetchedPost = await response.json()
          setPost(fetchedPost)
        } else {
          setNotFound(true)
        }
      } catch (error) {
        console.error('Error fetching post:', error)
        setNotFound(true)
      } finally {
        setLoading(false)
      }
    }

    fetchPost()
  }, [postId])

  const formatDate = (date: Date | string) => {
    const dateObj = date instanceof Date ? date : new Date(date)
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(dateObj)
  }

  if (loading) {
    return (
      <Layout>
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          Loading post...
        </div>
      </Layout>
    )
  }

  if (notFound || !post) {
    return (
      <Layout>
        <NotFound>
          <h1>404</h1>
          <p>Post not found</p>
          <NotFoundButton href="/">Back to Home</NotFoundButton>
        </NotFound>
      </Layout>
    )
  }

  return (
    <Layout>
      <Article>
        <BackLink href="/">Back to Home</BackLink>
        
        <PostHeader>
          <PostTitle>{post.title}</PostTitle>
          <PostMeta>
            <AuthorName>{post.author?.name || 'Unknown Author'}</AuthorName>
            <PostDate>{formatDate(post.createdAt)}</PostDate>
            <PostType $isVip={post.type === 'VIP'}>
              {post.type === 'VIP' ? 'VIP Content' : 'Regular Post'}
            </PostType>
          </PostMeta>
        </PostHeader>
        
        <PostContent 
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </Article>
    </Layout>
  )
}