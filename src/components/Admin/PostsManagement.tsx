import React, { useState, useEffect } from 'react'
import styled from 'styled-components'

const Container = styled.div`
  padding: 30px;
`

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
`

const Title = styled.h2`
  color: #2c3e50;
  margin: 0;
  font-size: 24px;
  font-weight: 600;
`

const Stats = styled.div`
  display: flex;
  gap: 20px;
`

const StatCard = styled.div`
  background: #f8f9fa;
  padding: 15px 20px;
  border-radius: 8px;
  text-align: center;
  min-width: 120px;
`

const StatNumber = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: #007bff;
  margin-bottom: 5px;
`

const StatLabel = styled.div`
  font-size: 12px;
  color: #6c757d;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`

const SearchBar = styled.div`
  margin-bottom: 20px;
  display: flex;
  gap: 15px;
  align-items: center;
`

const SearchInput = styled.input`
  flex: 1;
  padding: 12px 16px;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  font-size: 14px;
  
  &:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
  }
`

const FilterSelect = styled.select`
  padding: 12px 16px;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  background: white;
  font-size: 14px;
  cursor: pointer;
  
  &:focus {
    outline: none;
    border-color: #007bff;
  }
`

const PostsTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`

const TableHeader = styled.thead`
  background: #f8f9fa;
  
  th {
    padding: 15px;
    text-align: left;
    font-weight: 600;
    color: #495057;
    border-bottom: 1px solid #dee2e6;
    font-size: 14px;
  }
`

const TableBody = styled.tbody`
  tr {
    border-bottom: 1px solid #f1f3f4;
    
    &:hover {
      background: #f8f9fa;
    }
  }
  
  td {
    padding: 15px;
    color: #495057;
    font-size: 14px;
    vertical-align: top;
  }
`

const PostTitle = styled.div`
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 5px;
  cursor: pointer;
  
  &:hover {
    color: #007bff;
  }
`

const PostMeta = styled.div`
  font-size: 12px;
  color: #6c757d;
`

const AuthorInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

const AuthorAvatar = styled.div`
  width: 32px;
  height: 32px;
  background: #007bff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 12px;
`

const AuthorDetails = styled.div`
  .name {
    font-weight: 500;
    color: #2c3e50;
    font-size: 13px;
  }
  .email {
    font-size: 12px;
    color: #6c757d;
  }
`

const StatusBadge = styled.span<{ $status: string }>`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  
  ${props => {
    switch (props.$status) {
      case 'published':
        return 'background: #d1edff; color: #0056b3;'
      case 'draft':
        return 'background: #fff3cd; color: #856404;'
      default:
        return 'background: #f8f9fa; color: #6c757d;'
    }
  }}
`

const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
`

const ActionButton = styled.button<{ $variant?: 'danger' | 'primary' }>`
  padding: 6px 12px;
  border: 1px solid;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  ${props => {
    switch (props.$variant) {
      case 'danger':
        return `
          background: #fff5f5;
          color: #dc3545;
          border-color: #dc3545;
          
          &:hover {
            background: #dc3545;
            color: white;
          }
        `
      case 'primary':
        return `
          background: #fff;
          color: #007bff;
          border-color: #007bff;
          
          &:hover {
            background: #007bff;
            color: white;
          }
        `
      default:
        return `
          background: #fff;
          color: #6c757d;
          border-color: #dee2e6;
          
          &:hover {
            background: #f8f9fa;
          }
        `
    }
  }}
`

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 60px 20px;
  color: #6c757d;
  font-size: 16px;
`

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #6c757d;
  
  .icon {
    font-size: 48px;
    margin-bottom: 20px;
  }
  
  .title {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 10px;
    color: #495057;
  }
  
  .description {
    font-size: 14px;
  }
`

const ConfirmDialog = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`

const ConfirmContent = styled.div`
  background: white;
  padding: 30px;
  border-radius: 12px;
  max-width: 400px;
  width: 90%;
  
  .title {
    font-size: 18px;
    font-weight: 600;
    color: #2c3e50;
    margin-bottom: 15px;
  }
  
  .message {
    color: #6c757d;
    margin-bottom: 25px;
    line-height: 1.5;
  }
  
  .actions {
    display: flex;
    gap: 10px;
    justify-content: flex-end;
  }
`

interface Post {
  id: string
  title: string
  content: string
  author: {
    id: string
    name: string
    email: string
  }
  status: 'published' | 'draft'
  createdAt: string
  updatedAt: string
  views?: number
}

export default function PostsManagement() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [deletePost, setDeletePost] = useState<Post | null>(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/admin/posts', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      if (!response.ok) {
        throw new Error('Failed to fetch posts')
      }

      const data = await response.json()
      setPosts(data.posts || [])
    } catch (err) {
      setError('Failed to load posts')
      console.error('Error fetching posts:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDeletePost = async (post: Post) => {
    setDeletePost(post)
  }

  const confirmDelete = async () => {
    if (!deletePost) return

    setDeleting(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/admin/posts/${deletePost.id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      if (!response.ok) {
        throw new Error('Failed to delete post')
      }

      setPosts(posts.filter(post => post.id !== deletePost.id))
      setDeletePost(null)
    } catch (err) {
      console.error('Error deleting post:', err)
      alert('Failed to delete post. Please try again.')
    } finally {
      setDeleting(false)
    }
  }

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.author.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || post.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const stats = {
    total: posts.length,
    published: posts.filter(p => p.status === 'published').length,
    draft: posts.filter(p => p.status === 'draft').length
  }

  if (loading) {
    return (
      <Container>
        <LoadingContainer>
          Loading posts...
        </LoadingContainer>
      </Container>
    )
  }

  return (
    <Container>
      <Header>
        <Title>Posts Management</Title>
        <Stats>
          <StatCard>
            <StatNumber>{stats.total}</StatNumber>
            <StatLabel>Total Posts</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{stats.published}</StatNumber>
            <StatLabel>Published</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{stats.draft}</StatNumber>
            <StatLabel>Draft</StatLabel>
          </StatCard>
        </Stats>
      </Header>

      <SearchBar>
        <SearchInput
          type="text"
          placeholder="Search posts by title or author..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <FilterSelect
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </FilterSelect>
      </SearchBar>

      {filteredPosts.length === 0 ? (
        <EmptyState>
          <div className="icon">📝</div>
          <div className="title">No posts found</div>
          <div className="description">
            {searchTerm || statusFilter !== 'all' 
              ? 'Try adjusting your search criteria'
              : 'No posts have been created yet'
            }
          </div>
        </EmptyState>
      ) : (
        <PostsTable>
          <TableHeader>
            <tr>
              <th>Post</th>
              <th>Author</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </TableHeader>
          <TableBody>
            {filteredPosts.map(post => (
              <tr key={post.id}>
                <td>
                  <PostTitle
                    onClick={() => window.open(`/post/${post.id}`, '_blank')}
                  >
                    {post.title}
                  </PostTitle>
                  <PostMeta>
                    {new Date(post.updatedAt).toLocaleDateString()} • 
                    {post.views ? ` ${post.views} views` : ' No views yet'}
                  </PostMeta>
                </td>
                <td>
                  <AuthorInfo>
                    <AuthorAvatar>
                      {post.author.name.charAt(0).toUpperCase()}
                    </AuthorAvatar>
                    <AuthorDetails>
                      <div className="name">{post.author.name}</div>
                      <div className="email">{post.author.email}</div>
                    </AuthorDetails>
                  </AuthorInfo>
                </td>
                <td>
                  <StatusBadge $status={post.status}>
                    {post.status}
                  </StatusBadge>
                </td>
                <td>
                  {new Date(post.createdAt).toLocaleDateString()}
                </td>
                <td>
                  <ActionButtons>
                    <ActionButton 
                      $variant="primary"
                      onClick={() => window.open(`/post/${post.id}`, '_blank')}
                    >
                      View
                    </ActionButton>
                    <ActionButton 
                      $variant="danger"
                      onClick={() => handleDeletePost(post)}
                    >
                      Delete
                    </ActionButton>
                  </ActionButtons>
                </td>
              </tr>
            ))}
          </TableBody>
        </PostsTable>
      )}

      {deletePost && (
        <ConfirmDialog>
          <ConfirmContent>
            <div className="title">Delete Post</div>
            <div className="message">
              Are you sure you want to delete "{deletePost.title}"? This action cannot be undone.
            </div>
            <div className="actions">
              <ActionButton
                onClick={() => setDeletePost(null)}
                disabled={deleting}
              >
                Cancel
              </ActionButton>
              <ActionButton
                $variant="danger"
                onClick={confirmDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </ActionButton>
            </div>
          </ConfirmContent>
        </ConfirmDialog>
      )}
    </Container>
  )
}