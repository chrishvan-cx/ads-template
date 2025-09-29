import React from 'react'

export const metadata = {
  title: 'Admin Dashboard - Ads Anything',
  description: 'Manage posts, advertisements, and users',
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-layout">
      {children}
    </div>
  )
}
