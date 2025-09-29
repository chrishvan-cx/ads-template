import { prisma } from './prisma'
import { PostType, AdPosition } from '@prisma/client'

// Post functions
export async function getAllPosts() {
  return prisma.post.findMany({
    include: {
      author: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })
}

export async function getVipPosts() {
  return prisma.post.findMany({
    where: {
      type: PostType.VIP,
    },
    include: {
      author: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })
}

export async function getNormalPosts() {
  return prisma.post.findMany({
    where: {
      type: PostType.NORMAL,
    },
    include: {
      author: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })
}

export async function getPostById(id: string) {
  return prisma.post.findUnique({
    where: { id },
    include: {
      author: true,
    },
  })
}

export async function createPost(data: {
  title: string
  content: string
  authorId: string
  type?: PostType
}) {
  return prisma.post.create({
    data: {
      title: data.title,
      content: data.content,
      authorId: data.authorId,
      type: data.type || PostType.NORMAL,
    },
    include: {
      author: true,
    },
  })
}

export async function updatePost(id: string, data: {
  title?: string
  content?: string
  type?: PostType
}) {
  return prisma.post.update({
    where: { id },
    data,
    include: {
      author: true,
    },
  })
}

export async function deletePost(id: string) {
  return prisma.post.delete({
    where: { id },
  })
}

// Ad functions
export async function getAllAds() {
  return prisma.ad.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  })
}

export async function getActiveAds() {
  return prisma.ad.findMany({
    where: {
      active: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })
}

export async function getAdsByPosition(position: AdPosition) {
  return prisma.ad.findMany({
    where: {
      position,
      active: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })
}

export async function getAdById(id: string) {
  return prisma.ad.findUnique({
    where: { id },
  })
}

export async function createAd(data: {
  title: string
  imageUrl: string
  linkUrl: string
  position: AdPosition
  active?: boolean
}) {
  return prisma.ad.create({
    data: {
      title: data.title,
      imageUrl: data.imageUrl,
      linkUrl: data.linkUrl,
      position: data.position,
      active: data.active ?? true,
    },
  })
}

export async function updateAd(id: string, data: {
  title?: string
  imageUrl?: string
  linkUrl?: string
  position?: AdPosition
  active?: boolean
}) {
  return prisma.ad.update({
    where: { id },
    data,
  })
}

export async function deleteAd(id: string) {
  return prisma.ad.delete({
    where: { id },
  })
}

// User functions
export async function getAllUsers() {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
      _count: {
        select: {
          posts: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  })
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  })
}

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
  })
}

export async function updateUserRole(id: string, role: 'USER' | 'ADMIN') {
  return prisma.user.update({
    where: { id },
    data: { role },
  })
}