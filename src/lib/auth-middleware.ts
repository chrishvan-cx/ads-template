import { NextRequest } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export interface AuthUser {
  id: string
  email: string
  name: string
  role: 'USER' | 'MODERATOR' | 'ADMIN'
  status?: 'ACTIVE' | 'SUSPENDED' | 'BANNED'
}

export async function verifyAdminToken(request: NextRequest): Promise<AuthUser | null> {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || !session.user) {
      return null
    }

    // Get user from database with current info
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        status: true
      }
    })

    if (!user) {
      return null
    }

    // Check if user is active
    if (user.status === 'BANNED' || user.status === 'SUSPENDED') {
      return null
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      status: user.status || 'ACTIVE'
    }
  } catch (error) {
    console.error('Error verifying admin token:', error)
    return null
  }
}

export async function verifyToken(request: NextRequest): Promise<AuthUser | null> {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || !session.user) {
      return null
    }

    // Get user from database with current info
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        status: true
      }
    })

    if (!user) {
      return null
    }

    // Check if user is active (allow suspended users to login but with limited access)
    if (user.status === 'BANNED') {
      return null
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      status: user.status || 'ACTIVE'
    }
  } catch (error) {
    console.error('Error verifying token:', error)
    return null
  }
}
