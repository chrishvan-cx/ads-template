'use client'

import styled from 'styled-components'
import { useState, useEffect } from 'react'
import AdBanner from './AdBanner'
import Navigation from './Navigation'

const MainContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`

const ContentWrapper = styled.div`
  display: flex;
  flex: 1;
  position: relative;
`

const SidebarAd = styled.div`
  position: sticky;
  top: 20px;
  height: fit-content;
  width: 300px;
  
  @media (max-width: 1600px) {
    display: none;
  }
`

const LeftSidebar = styled(SidebarAd)`
  margin-right: 20px;
`

const RightSidebar = styled(SidebarAd)`
  margin-left: 20px;
`

const MainContent = styled.main`
  flex: 1;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  padding: 0 20px;
  
  @media (max-width: 768px) {
    padding: 0 16px;
  }
`

const TopAdContainer = styled.div`
  width: 100%;
  margin-bottom: 20px;
  display: flex;
  justify-content: center;
`

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const [leftAds, setLeftAds] = useState<any[]>([])
  const [rightAds, setRightAds] = useState<any[]>([])
  const [topAds, setTopAds] = useState<any[]>([])

  useEffect(() => {
    const fetchAds = async () => {
      try {
        const [left, right, top] = await Promise.all([
          fetch('/api/ads?position=LEFT').then(res => res.json()),
          fetch('/api/ads?position=RIGHT').then(res => res.json()),
          fetch('/api/ads?position=TOP').then(res => res.json()),
        ])
        setLeftAds(left)
        setRightAds(right)
        setTopAds(top)
      } catch (error) {
        console.error('Error fetching ads:', error)
      }
    }

    fetchAds()
  }, [])

  return (
    <MainContainer>
      <Navigation />
      
      {/* Top Banner Ad */}
      {topAds.length > 0 && (
        <TopAdContainer>
          <AdBanner ad={topAds[0]} />
        </TopAdContainer>
      )}
      
      <ContentWrapper>
        {/* Left Sidebar Ad */}
        {leftAds.length > 0 && (
          <LeftSidebar>
            <AdBanner ad={leftAds[0]} />
          </LeftSidebar>
        )}
        
        {/* Main Content */}
        <MainContent>
          {children}
        </MainContent>
        
        {/* Right Sidebar Ad */}
        {rightAds.length > 0 && (
          <RightSidebar>
            <AdBanner ad={rightAds[0]} />
          </RightSidebar>
        )}
      </ContentWrapper>
    </MainContainer>
  )
}