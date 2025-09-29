import React, { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import styled from 'styled-components'
import PostsManagement from '../components/Admin/PostsManagement'
import AdsManagement from '../components/Admin/AdsManagement'
import UsersManagement from '../components/Admin/UsersManagement'

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
  background: #f8f9fa;
`

const Header = styled.div`
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
`

const Title = styled.h1`
  color: #2c3e50;
  margin: 0 0 10px 0;
  font-size: 32px;
  font-weight: 700;
`

const Subtitle = styled.p`
  color: #7f8c8d;
  margin: 0;
  font-size: 16px;
`

const TabNavigation = styled.div`
  display: flex;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
  overflow: hidden;
`

const TabButton = styled.button<{ $active: boolean }>`
  flex: 1;
  padding: 20px 30px;
  border: none;
  background: ${props => props.$active ? '#007bff' : 'white'};
  color: ${props => props.$active ? 'white' : '#6c757d'};
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  
  &:hover {
    background: ${props => props.$active ? '#0056b3' : '#f8f9fa'};
    color: ${props => props.$active ? 'white' : '#495057'};
  }
  
  &:not(:last-child) {
    border-right: 1px solid #e9ecef;
  }
`

const TabContent = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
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
  margin: 20px;
  border: 1px solid #f5c6cb;
`

type TabType = 'posts' | 'ads' | 'users'

interface AdminDashboardProps {}

export default function AdminDashboard({}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>('posts')
  const [error, setError] = useState<string | null>(null)
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'loading') {
      return // Still loading
    }

    if (status === 'unauthenticated') {
      router.push('/auth/signin')
      return
    }

    if (status === 'authenticated') {
      if (!session?.user?.role || session.user.role !== 'ADMIN') {
        setError('Access denied. Admin privileges required.')
        setTimeout(() => router.push('/'), 3000)
        return
      }
    }
  }, [session, status, router])

  if (status === 'loading') {
    return (
      <Container>
        <LoadingContainer>
          <div>Verifying admin access...</div>
        </LoadingContainer>
      </Container>
    )
  }

  if (error) {
    return (
      <Container>
        <ErrorContainer>
          <h3>Access Error</h3>
          <p>{error}</p>
          <p>Redirecting...</p>
        </ErrorContainer>
      </Container>
    )
  }

  if (status === 'unauthenticated') {
    return null // Will redirect via useEffect
  }

  if (!session?.user || session.user.role !== 'ADMIN') {
    return null // Will redirect via useEffect
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'posts':
        return <PostsManagement />
      case 'ads':
        return <AdsManagement />
      case 'users':
        return <UsersManagement />
      default:
        return <PostsManagement />
    }
  }

  return (
    <Container>
      <Header>
        <Title>Admin Dashboard</Title>
        <Subtitle>Manage posts, advertisements, and users</Subtitle>
      </Header>

      <TabNavigation>
        <TabButton 
          $active={activeTab === 'posts'} 
          onClick={() => setActiveTab('posts')}
        >
          📝 Posts Management
        </TabButton>
        <TabButton 
          $active={activeTab === 'ads'} 
          onClick={() => setActiveTab('ads')}
        >
          📢 Ads Management
        </TabButton>
        <TabButton 
          $active={activeTab === 'users'} 
          onClick={() => setActiveTab('users')}
        >
          👥 Users Management
        </TabButton>
      </TabNavigation>

      <TabContent>
        {renderTabContent()}
      </TabContent>
    </Container>
  )
}