'use client'

import styled from 'styled-components'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { UserRole } from '@prisma/client'

const Nav = styled.nav`
  background: #fff;
  border-bottom: 1px solid #e1e1e1;
  padding: 0 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`

const NavContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
`

const Logo = styled(Link)`
  font-size: 24px;
  font-weight: bold;
  color: #007bff;
  text-decoration: none;
  
  &:hover {
    color: #0056b3;
  }
`

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  
  @media (max-width: 768px) {
    gap: 16px;
  }
`

const NavLink = styled(Link)`
  color: #333;
  text-decoration: none;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 4px;
  transition: all 0.2s ease;
  
  &:hover {
    color: #007bff;
    background-color: #f8f9fa;
  }
  
  @media (max-width: 768px) {
    padding: 6px 12px;
    font-size: 14px;
  }
`

const UserMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`

const UserInfo = styled.span`
  color: #666;
  font-size: 14px;
  
  @media (max-width: 768px) {
    display: none;
  }
`

const LogoutButton = styled.button`
  background: #dc3545;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s ease;
  
  &:hover {
    background: #c82333;
  }
  
  @media (max-width: 768px) {
    padding: 6px 12px;
    font-size: 14px;
  }
`

export default function Navigation() {
  const { data: session, status } = useSession()

  const handleSignOut = async () => {
    await signOut({ callbackUrl: '/' })
  }

  return (
    <Nav>
      <NavContainer>
        <Logo href="/">Ads Anything</Logo>
        
        <NavLinks>
          <NavLink href="/">Home</NavLink>
          
          {status === 'loading' ? (
            <span>Loading...</span>
          ) : session ? (
            <UserMenu>
              <NavLink href="/create-post">Create Post</NavLink>
              {session.user.role === UserRole.ADMIN && (
                <NavLink href="/admin">Admin</NavLink>
              )}
              <UserInfo>Welcome, {session.user.name || session.user.email}</UserInfo>
              <LogoutButton onClick={handleSignOut}>Logout</LogoutButton>
            </UserMenu>
          ) : (
            <>
              <NavLink href="/auth/signin">Login</NavLink>
              <NavLink href="/auth/register">Register</NavLink>
            </>
          )}
        </NavLinks>
      </NavContainer>
    </Nav>
  )
}