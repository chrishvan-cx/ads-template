'use client'

import styled from 'styled-components'
import Image from 'next/image'

const AdContainer = styled.a`
  display: block;
  transition: opacity 0.2s ease;
  
  &:hover {
    opacity: 0.9;
  }
`

const AdImage = styled(Image)`
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;
  
  &:hover {
    transform: translateY(-2px);
  }
`

interface Ad {
  id: string
  title: string
  imageUrl: string
  linkUrl: string
  position: 'TOP' | 'LEFT' | 'RIGHT'
}

interface AdBannerProps {
  ad: Ad
}

export default function AdBanner({ ad }: AdBannerProps) {
  const getImageDimensions = () => {
    switch (ad.position) {
      case 'TOP':
        return { width: 1200, height: 100 }
      case 'LEFT':
      case 'RIGHT':
        return { width: 300, height: 600 }
      default:
        return { width: 300, height: 250 }
    }
  }

  const dimensions = getImageDimensions()

  return (
    <AdContainer
      href={ad.linkUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={ad.title}
    >
      <AdImage
        src={ad.imageUrl}
        alt={ad.title}
        width={dimensions.width}
        height={dimensions.height}
        priority={ad.position === 'TOP'}
      />
    </AdContainer>
  )
}