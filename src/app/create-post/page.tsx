'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import styled from 'styled-components'
import dynamic from 'next/dynamic'
import Layout from '@/components/Layout'
import { PostType } from '@prisma/client'

// Dynamically import the editor to avoid SSR issues
const RichTextEditor = dynamic(() => import('@/components/Editor/RichTextEditor'), {
  ssr: false,
  loading: () => (
    <div style={{
      border: '2px solid #e1e1e1',
      borderRadius: '8px',
      padding: '16px',
      minHeight: '300px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#666',
      fontStyle: 'italic'
    }}>
      Loading editor...
    </div>
  )
})

const Container = styled.div`
  max-width: 800px;
  margin: 40px auto;
  padding: 32px;
`

const Header = styled.div`
  margin-bottom: 32px;
`

const Title = styled.h1`
  font-size: 32px;
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
`

const Subtitle = styled.p`
  color: #666;
  font-size: 16px;
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
`

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const Label = styled.label`
  font-weight: 600;
  color: #333;
  font-size: 16px;
`

const Input = styled.input`
  padding: 12px 16px;
  border: 2px solid #e1e1e1;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
  }
`

const EditorContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const EditorWrapper = styled.div`
  border: 2px solid #e1e1e1;
  border-radius: 8px;
  overflow: hidden;
  transition: border-color 0.2s ease;
  
  &:focus-within {
    border-color: #007bff;
    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
  }
`

const ButtonGroup = styled.div`
  display: flex;
  gap: 16px;
  justify-content: flex-end;
`

const Button = styled.button<{ $variant?: 'primary' | 'secondary' }>`
  background: ${props => props.$variant === 'secondary' ? '#6c757d' : '#007bff'};
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
  
  &:hover {
    background: ${props => props.$variant === 'secondary' ? '#5a6268' : '#0056b3'};
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`

const ErrorMessage = styled.div`
  background: #f8d7da;
  color: #721c24;
  padding: 12px 16px;
  border-radius: 6px;
  border: 1px solid #f5c6cb;
  margin-bottom: 16px;
`

const SuccessMessage = styled.div`
  background: #d4edda;
  color: #155724;
  padding: 12px 16px;
  border-radius: 6px;
  border: 1px solid #c3e6cb;
  margin-bottom: 16px;
`

const LoginPrompt = styled.div`
  text-align: center;
  padding: 80px 20px;
  
  h2 {
    font-size: 24px;
    color: #333;
    margin-bottom: 16px;
  }
  
  p {
    color: #666;
    margin-bottom: 24px;
  }
  
  a {
    color: #007bff;
    text-decoration: none;
    font-weight: 600;
    
    &:hover {
      text-decoration: underline;
    }
  }
`

export default function CreatePost() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: '',
    content: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleContentChange = (content: string) => {
    setFormData(prev => ({
      ...prev,
      content
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    if (!formData.title.trim()) {
      setError('Please enter a title for your post')
      setLoading(false)
      return
    }

    if (!formData.content.trim()) {
      setError('Please write some content for your post')
      setLoading(false)
      return
    }

    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: formData.title.trim(),
          content: formData.content,
          type: PostType.NORMAL,
        }),
      })

      if (response.ok) {
        const newPost = await response.json()
        setSuccess('Post created successfully!')
        
        // Redirect to the new post after 2 seconds
        setTimeout(() => {
          router.push(`/post/${newPost.id}`)
        }, 2000)
      } else {
        const errorData = await response.json()
        setError(errorData.error || 'Failed to create post')
      }
    } catch (error) {
      console.error('Error creating post:', error)
      setError('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    router.push('/')
  }

  if (status === 'loading') {
    return (
      <Layout>
        <Container>
          <div style={{ textAlign: 'center', padding: '40px' }}>
            Loading...
          </div>
        </Container>
      </Layout>
    )
  }

  if (!session) {
    return (
      <Layout>
        <Container>
          <LoginPrompt>
            <h2>Sign In Required</h2>
            <p>You need to be logged in to create a post.</p>
            <a href="/auth/signin">Sign In</a> or <a href="/auth/register">Create Account</a>
          </LoginPrompt>
        </Container>
      </Layout>
    )
  }

  return (
    <Layout>
      <Container>
        <Header>
          <Title>Create New Post</Title>
          <Subtitle>Share your thoughts with the community</Subtitle>
        </Header>

        {error && <ErrorMessage>{error}</ErrorMessage>}
        {success && <SuccessMessage>{success}</SuccessMessage>}

        <Form onSubmit={handleSubmit}>
          <InputGroup>
            <Label htmlFor="title">Post Title</Label>
            <Input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter an engaging title for your post..."
              disabled={loading}
            />
          </InputGroup>

          <EditorContainer>
            <Label>Post Content</Label>
            <EditorWrapper>
              <RichTextEditor
                content={formData.content}
                onChange={handleContentChange}
                placeholder="Write your post content here... Use the toolbar to format your text."
                disabled={loading}
              />
            </EditorWrapper>
          </EditorContainer>

          <ButtonGroup>
            <Button 
              type="button" 
              $variant="secondary" 
              onClick={handleCancel}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Publishing...' : 'Publish Post'}
            </Button>
          </ButtonGroup>
        </Form>
      </Container>
    </Layout>
  )
}