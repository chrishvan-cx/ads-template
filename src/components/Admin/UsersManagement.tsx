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

const UsersTable = styled.table`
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

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

const UserAvatar = styled.div<{ $color?: string }>`
  width: 40px;
  height: 40px;
  background: ${props => props.$color || '#007bff'};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 16px;
  flex-shrink: 0;
`

const UserDetails = styled.div`
  .name {
    font-weight: 600;
    color: #2c3e50;
    margin-bottom: 4px;
    font-size: 15px;
  }
  
  .email {
    color: #6c757d;
    font-size: 13px;
  }
`

const RoleBadge = styled.span<{ $role: string }>`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  
  ${props => {
    switch (props.$role) {
      case 'admin':
        return 'background: #e7f3ff; color: #0056b3; border: 1px solid #b6d7ff;'
      case 'moderator':
        return 'background: #fff3e0; color: #e65100; border: 1px solid #ffcc80;'
      case 'user':
        return 'background: #e8f5e8; color: #2e7d32; border: 1px solid #a5d6a7;'
      default:
        return 'background: #f8f9fa; color: #6c757d; border: 1px solid #dee2e6;'
    }
  }}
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
      case 'active':
        return 'background: #d1edff; color: #0056b3;'
      case 'suspended':
        return 'background: #ffeaa7; color: #b8860b;'
      case 'banned':
        return 'background: #ffcccb; color: #dc3545;'
      default:
        return 'background: #f8f9fa; color: #6c757d;'
    }
  }}
`

const UserStats = styled.div`
  font-size: 12px;
  color: #6c757d;
  
  .stat {
    margin-bottom: 4px;
    
    .label {
      font-weight: 500;
    }
  }
`

const ActionButtons = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`

const ActionButton = styled.button<{ $variant?: 'danger' | 'primary' | 'warning' | 'success' }>`
  padding: 4px 8px;
  border: 1px solid;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
  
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
      case 'warning':
        return `
          background: #fff8e1;
          color: #f57c00;
          border-color: #f57c00;
          
          &:hover {
            background: #f57c00;
            color: white;
          }
        `
      case 'success':
        return `
          background: #f8fff8;
          color: #28a745;
          border-color: #28a745;
          
          &:hover {
            background: #28a745;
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

const Modal = styled.div`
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
  padding: 20px;
`

const ModalContent = styled.div`
  background: white;
  border-radius: 12px;
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
`

const ModalHeader = styled.div`
  padding: 25px 30px 0 30px;
  border-bottom: 1px solid #e9ecef;
  margin-bottom: 0;
  
  h3 {
    color: #2c3e50;
    margin: 0 0 20px 0;
    font-size: 20px;
    font-weight: 600;
  }
`

const ModalBody = styled.div`
  padding: 30px;
`

const FormGroup = styled.div`
  margin-bottom: 20px;
  
  label {
    display: block;
    margin-bottom: 8px;
    font-weight: 500;
    color: #495057;
    font-size: 14px;
  }
  
  select, input {
    width: 100%;
    padding: 12px 16px;
    border: 1px solid #dee2e6;
    border-radius: 8px;
    font-size: 14px;
    transition: border-color 0.2s ease;
    
    &:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
    }
  }
`

const ModalActions = styled.div`
  padding: 0 30px 30px 30px;
  display: flex;
  gap: 12px;
  justify-content: flex-end;
`

interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'moderator' | 'user'
  status: 'active' | 'suspended' | 'banned'
  createdAt: string
  lastLoginAt?: string
  postsCount: number
  commentsCount?: number
  avatarColor?: string
}

interface ConfirmAction {
  type: 'delete' | 'ban' | 'suspend' | 'activate'
  user: User
  title: string
  message: string
}

export default function UsersManagement() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [confirmAction, setConfirmAction] = useState<ConfirmAction | null>(null)
  const [editUser, setEditUser] = useState<User | null>(null)
  const [processing, setProcessing] = useState(false)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/admin/users', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      if (!response.ok) {
        throw new Error('Failed to fetch users')
      }

      const data = await response.json()
      // Generate avatar colors for users
      const usersWithColors = (data.users || []).map((user: User) => ({
        ...user,
        avatarColor: getAvatarColor(user.name)
      }))
      setUsers(usersWithColors)
    } catch (err) {
      console.error('Error fetching users:', err)
    } finally {
      setLoading(false)
    }
  }

  const getAvatarColor = (name: string) => {
    const colors = ['#007bff', '#28a745', '#dc3545', '#ffc107', '#17a2b8', '#6f42c1', '#e83e8c', '#fd7e14']
    const hash = name.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0)
      return a & a
    }, 0)
    return colors[Math.abs(hash) % colors.length]
  }

  const handleDeleteUser = (user: User) => {
    setConfirmAction({
      type: 'delete',
      user,
      title: 'Delete User',
      message: `Are you sure you want to permanently delete "${user.name}"? This will remove all their posts and comments. This action cannot be undone.`
    })
  }

  const handleBanUser = (user: User) => {
    setConfirmAction({
      type: 'ban',
      user,
      title: 'Ban User',
      message: `Are you sure you want to ban "${user.name}"? They will be unable to access the platform.`
    })
  }

  const handleSuspendUser = (user: User) => {
    setConfirmAction({
      type: 'suspend',
      user,
      title: 'Suspend User',
      message: `Are you sure you want to suspend "${user.name}"? They will have limited access to the platform.`
    })
  }

  const handleActivateUser = (user: User) => {
    setConfirmAction({
      type: 'activate',
      user,
      title: 'Activate User',
      message: `Are you sure you want to activate "${user.name}"? They will regain full access to the platform.`
    })
  }

  const confirmActionHandler = async () => {
    if (!confirmAction) return

    setProcessing(true)
    try {
      const token = localStorage.getItem('token')
      let endpoint = ''
      let method = 'PATCH'
      let body: any = {}

      switch (confirmAction.type) {
        case 'delete':
          endpoint = `/api/admin/users/${confirmAction.user.id}`
          method = 'DELETE'
          break
        case 'ban':
          endpoint = `/api/admin/users/${confirmAction.user.id}/status`
          body = { status: 'banned' }
          break
        case 'suspend':
          endpoint = `/api/admin/users/${confirmAction.user.id}/status`
          body = { status: 'suspended' }
          break
        case 'activate':
          endpoint = `/api/admin/users/${confirmAction.user.id}/status`
          body = { status: 'active' }
          break
      }

      const response = await fetch(endpoint, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: method !== 'DELETE' ? JSON.stringify(body) : undefined
      })

      if (!response.ok) {
        throw new Error(`Failed to ${confirmAction.type} user`)
      }

      if (confirmAction.type === 'delete') {
        setUsers(users.filter(u => u.id !== confirmAction.user.id))
      } else {
        setUsers(users.map(u => 
          u.id === confirmAction.user.id 
            ? { ...u, status: body.status }
            : u
        ))
      }

      setConfirmAction(null)
    } catch (err) {
      console.error(`Error ${confirmAction.type}ing user:`, err)
      alert(`Failed to ${confirmAction.type} user. Please try again.`)
    } finally {
      setProcessing(false)
    }
  }

  const handleEditRole = (user: User) => {
    setEditUser(user)
  }

  const handleRoleChange = async (newRole: string) => {
    if (!editUser) return

    setProcessing(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/admin/users/${editUser.id}/role`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ role: newRole })
      })

      if (!response.ok) {
        throw new Error('Failed to update user role')
      }

      setUsers(users.map(u => 
        u.id === editUser.id 
          ? { ...u, role: newRole as User['role'] }
          : u
      ))

      setEditUser(null)
    } catch (err) {
      console.error('Error updating user role:', err)
      alert('Failed to update user role. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter
    return matchesSearch && matchesRole && matchesStatus
  })

  const stats = {
    total: users.length,
    active: users.filter(u => u.status === 'active').length,
    admins: users.filter(u => u.role === 'admin').length,
    suspended: users.filter(u => u.status === 'suspended').length,
    banned: users.filter(u => u.status === 'banned').length
  }

  if (loading) {
    return (
      <Container>
        <LoadingContainer>
          Loading users...
        </LoadingContainer>
      </Container>
    )
  }

  return (
    <Container>
      <Header>
        <Title>Users Management</Title>
        <Stats>
          <StatCard>
            <StatNumber>{stats.total}</StatNumber>
            <StatLabel>Total Users</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{stats.active}</StatNumber>
            <StatLabel>Active Users</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{stats.admins}</StatNumber>
            <StatLabel>Admins</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{stats.suspended}</StatNumber>
            <StatLabel>Suspended</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{stats.banned}</StatNumber>
            <StatLabel>Banned</StatLabel>
          </StatCard>
        </Stats>
      </Header>

      <SearchBar>
        <SearchInput
          type="text"
          placeholder="Search users by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <FilterSelect
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="moderator">Moderator</option>
          <option value="user">User</option>
        </FilterSelect>
        <FilterSelect
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="suspended">Suspended</option>
          <option value="banned">Banned</option>
        </FilterSelect>
      </SearchBar>

      {filteredUsers.length === 0 ? (
        <EmptyState>
          <div className="icon">👥</div>
          <div className="title">No users found</div>
          <div className="description">
            {searchTerm || roleFilter !== 'all' || statusFilter !== 'all'
              ? 'Try adjusting your search criteria'
              : 'No users have been registered yet'
            }
          </div>
        </EmptyState>
      ) : (
        <UsersTable>
          <TableHeader>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
              <th>Activity</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </TableHeader>
          <TableBody>
            {filteredUsers.map(user => (
              <tr key={user.id}>
                <td>
                  <UserInfo>
                    <UserAvatar $color={user.avatarColor}>
                      {user.name.charAt(0).toUpperCase()}
                    </UserAvatar>
                    <UserDetails>
                      <div className="name">{user.name}</div>
                      <div className="email">{user.email}</div>
                    </UserDetails>
                  </UserInfo>
                </td>
                <td>
                  <RoleBadge $role={user.role}>
                    {user.role}
                  </RoleBadge>
                </td>
                <td>
                  <StatusBadge $status={user.status}>
                    {user.status}
                  </StatusBadge>
                </td>
                <td>
                  <UserStats>
                    <div className="stat">
                      <span className="label">Posts:</span> {user.postsCount}
                    </div>
                    <div className="stat">
                      <span className="label">Comments:</span> {user.commentsCount || 0}
                    </div>
                    <div className="stat">
                      <span className="label">Last login:</span> {' '}
                      {user.lastLoginAt 
                        ? new Date(user.lastLoginAt).toLocaleDateString()
                        : 'Never'
                      }
                    </div>
                  </UserStats>
                </td>
                <td>
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td>
                  <ActionButtons>
                    <ActionButton
                      $variant="primary"
                      onClick={() => handleEditRole(user)}
                    >
                      Edit Role
                    </ActionButton>
                    {user.status === 'active' && (
                      <>
                        <ActionButton
                          $variant="warning"
                          onClick={() => handleSuspendUser(user)}
                        >
                          Suspend
                        </ActionButton>
                        <ActionButton
                          $variant="danger"
                          onClick={() => handleBanUser(user)}
                        >
                          Ban
                        </ActionButton>
                      </>
                    )}
                    {(user.status === 'suspended' || user.status === 'banned') && (
                      <ActionButton
                        $variant="success"
                        onClick={() => handleActivateUser(user)}
                      >
                        Activate
                      </ActionButton>
                    )}
                    <ActionButton
                      $variant="danger"
                      onClick={() => handleDeleteUser(user)}
                    >
                      Delete
                    </ActionButton>
                  </ActionButtons>
                </td>
              </tr>
            ))}
          </TableBody>
        </UsersTable>
      )}

      {confirmAction && (
        <ConfirmDialog>
          <ConfirmContent>
            <div className="title">{confirmAction.title}</div>
            <div className="message">{confirmAction.message}</div>
            <div className="actions">
              <ActionButton
                onClick={() => setConfirmAction(null)}
                disabled={processing}
              >
                Cancel
              </ActionButton>
              <ActionButton
                $variant="danger"
                onClick={confirmActionHandler}
                disabled={processing}
              >
                {processing ? 'Processing...' : 'Confirm'}
              </ActionButton>
            </div>
          </ConfirmContent>
        </ConfirmDialog>
      )}

      {editUser && (
        <Modal>
          <ModalContent>
            <ModalHeader>
              <h3>Edit User Role</h3>
            </ModalHeader>
            <ModalBody>
              <div style={{ marginBottom: '20px' }}>
                <strong>User:</strong> {editUser.name} ({editUser.email})
              </div>
              <FormGroup>
                <label>Role</label>
                <select
                  defaultValue={editUser.role}
                  onChange={(e) => handleRoleChange(e.target.value)}
                  disabled={processing}
                >
                  <option value="user">User</option>
                  <option value="moderator">Moderator</option>
                  <option value="admin">Admin</option>
                </select>
              </FormGroup>
            </ModalBody>
            <ModalActions>
              <ActionButton
                onClick={() => setEditUser(null)}
                disabled={processing}
              >
                Cancel
              </ActionButton>
            </ModalActions>
          </ModalContent>
        </Modal>
      )}
    </Container>
  )
}