'use client'

import styled from 'styled-components'
import Link from 'next/link'

const Section = styled.section`
  margin-bottom: 48px;
`

const SectionTitle = styled.h2<{ $variant: 'vip' | 'normal' }>`
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 24px;
  color: ${props => props.$variant === 'vip' ? '#FFD700' : '#333'};
  display: flex;
  align-items: center;
  gap: 12px;
  
  &::before {
    content: ${props => props.$variant === 'vip' ? '"👑"' : '""'};
    font-size: 24px;
  }
`

const PostGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`

const PostCard = styled.article<{ $variant: 'vip' | 'normal' }>`
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
  border: 2px solid ${props => props.$variant === 'vip' ? '#FFD700' : '#e1e1e1'};
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  }
`

const PostTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
  line-height: 1.3;
`

const PostMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  color: #666;
  font-size: 14px;
  margin-bottom: 16px;
`

const AuthorName = styled.span`
  font-weight: 500;
  color: #007bff;
`

const PostDate = styled.span`
  &::before {
    content: '•';
    margin-right: 8px;
  }
`

const PostPreview = styled.div`
  color: #555;
  line-height: 1.5;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  
  p, h2, h3 {
    margin: 0;
    font-size: 14px;
    font-weight: normal;
  }
  
  ul, ol {
    margin: 0;
    padding-left: 20px;
  }
`

const ReadMoreLink = styled(Link)<{ $variant: 'vip' | 'normal' }>`
  display: inline-block;
  margin-top: 16px;
  color: ${props => props.$variant === 'vip' ? '#FFD700' : '#007bff'};
  font-weight: 600;
  text-decoration: none;
  font-size: 14px;
  
  &:hover {
    text-decoration: underline;
  }
`

const VipBadge = styled.span`
  background: linear-gradient(45deg, #FFD700, #FFA500);
  color: #000;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
  text-transform: uppercase;
  margin-left: 8px;
`

interface Post {
  id: string
  title: string
  content: string
  type: 'VIP' | 'NORMAL'
  authorId: string
  createdAt: Date | string
  author?: {
    id: string
    name: string
    email: string
  }
}

interface PostSectionProps {
  title: string
  posts: Post[]
  variant: 'vip' | 'normal'
}

export default function PostSection({ title, posts, variant }: PostSectionProps) {
  const formatDate = (date: Date | string) => {
    const dateObj = date instanceof Date ? date : new Date(date)
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(dateObj)
  }

  const stripHtml = (html: string) => {
    return html.replace(/<[^>]*>/g, '').trim()
  }

  return (
    <Section>
      <SectionTitle $variant={variant}>
        {title}
        {variant === 'vip' && <VipBadge>Premium</VipBadge>}
      </SectionTitle>
      
      {posts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        <PostGrid>
          {posts.map((post) => (
            <PostCard key={post.id} $variant={variant}>
              <PostTitle>{post.title}</PostTitle>
              <PostMeta>
                <AuthorName>{post.author?.name || 'Unknown Author'}</AuthorName>
                <PostDate>{formatDate(post.createdAt)}</PostDate>
              </PostMeta>
              <PostPreview 
                dangerouslySetInnerHTML={{ 
                  __html: stripHtml(post.content).slice(0, 150) + '...' 
                }} 
              />
              <ReadMoreLink href={`/post/${post.id}`} $variant={variant}>
                Read Full Article →
              </ReadMoreLink>
            </PostCard>
          ))}
        </PostGrid>
      )}
    </Section>
  )
}
