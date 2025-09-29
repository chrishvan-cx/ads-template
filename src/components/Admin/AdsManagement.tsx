import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { validateImageFile, SUPPORTED_IMAGE_TYPES, FORMAT_DISPLAY_NAMES } from '@/lib/image-validation'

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

const AddButton = styled.button`
  background: #007bff;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background 0.2s ease;
  
  &:hover {
    background: #0056b3;
  }
`

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`

const StatCard = styled.div`
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
`

const StatNumber = styled.div`
  font-size: 28px;
  font-weight: bold;
  color: #007bff;
  margin-bottom: 8px;
`

const StatLabel = styled.div`
  font-size: 14px;
  color: #6c757d;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`

const AdsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`

const AdCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`

const AdImage = styled.div<{ $src?: string }>`
  height: 200px;
  background: ${props => props.$src ? `url(${props.$src})` : '#e9ecef'};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
  
  ${props => !props.$src && `
    display: flex;
    align-items: center;
    justify-content: center;
    color: #6c757d;
    font-size: 48px;
  `}
`

const AdStatus = styled.div<{ $status: string }>`
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  
  ${props => {
    switch (props.$status) {
      case 'active':
        return 'background: rgba(40, 167, 69, 0.9); color: white;'
      case 'inactive':
        return 'background: rgba(108, 117, 125, 0.9); color: white;'
      case 'expired':
        return 'background: rgba(220, 53, 69, 0.9); color: white;'
      default:
        return 'background: rgba(108, 117, 125, 0.9); color: white;'
    }
  }}
`

const AdContent = styled.div`
  padding: 20px;
`

const AdTitle = styled.h3`
  color: #2c3e50;
  margin: 0 0 8px 0;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.2;
`

const AdDescription = styled.p`
  color: #6c757d;
  margin: 0 0 15px 0;
  font-size: 14px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`

const AdMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  font-size: 12px;
  color: #6c757d;
  
  .price {
    font-weight: 600;
    color: #28a745;
    font-size: 16px;
  }
  
  .duration {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    
    .label {
      margin-bottom: 2px;
    }
  }
`

const AdActions = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 15px;
`

const ActionButton = styled.button<{ $variant?: 'danger' | 'primary' | 'success' }>`
  flex: 1;
  padding: 8px 12px;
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
  max-width: 600px;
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
  margin-bottom: 25px;
  
  label {
    display: block;
    margin-bottom: 8px;
    font-weight: 500;
    color: #495057;
    font-size: 14px;
  }
  
  input, textarea, select {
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
  
  textarea {
    resize: vertical;
    min-height: 100px;
  }
  
  .file-input-container {
    position: relative;
    
    input[type="file"] {
      position: absolute;
      opacity: 0;
      width: 100%;
      height: 100%;
      cursor: pointer;
    }
    
    .file-input-display {
      background: #f8f9fa;
      border: 2px dashed #dee2e6;
      border-radius: 8px;
      padding: 30px;
      text-align: center;
      cursor: pointer;
      transition: all 0.2s ease;
      
      &:hover {
        border-color: #007bff;
        background: #f0f8ff;
      }
      
      .icon {
        font-size: 24px;
        margin-bottom: 10px;
        color: #6c757d;
      }
      
      .text {
        font-size: 14px;
        color: #6c757d;
        margin-bottom: 5px;
      }
      
      .subtext {
        font-size: 12px;
        color: #9aa0a6;
      }
    }
  }
  
  .image-preview {
    margin-top: 15px;
    border-radius: 8px;
    overflow: hidden;
    
    img {
      width: 100%;
      height: 200px;
      object-fit: cover;
    }
  }
`

const ModalActions = styled.div`
  padding: 0 30px 30px 30px;
  display: flex;
  gap: 12px;
  justify-content: flex-end;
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
    margin-bottom: 20px;
  }
`

interface AdBanner {
  id: string
  title: string
  description: string
  imageUrl?: string
  clickUrl: string
  status: 'active' | 'inactive' | 'expired'
  price: number
  startDate: string
  endDate: string
  clicks: number
  impressions: number
  createdAt: string
}

interface AdFormData {
  title: string
  description: string
  clickUrl: string
  price: number
  startDate: string
  endDate: string
  status: 'active' | 'inactive'
}

export default function AdsManagement() {
  const [ads, setAds] = useState<AdBanner[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingAd, setEditingAd] = useState<AdBanner | null>(null)
  const [formData, setFormData] = useState<AdFormData>({
    title: '',
    description: '',
    clickUrl: '',
    price: 0,
    startDate: '',
    endDate: '',
    status: 'active'
  })
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchAds()
  }, [])

  const fetchAds = async () => {
    try {
      const response = await fetch('/api/admin/ads')

      if (!response.ok) {
        throw new Error('Failed to fetch ads')
      }

      const data = await response.json()
      setAds(data.ads || [])
    } catch (err) {
      console.error('Error fetching ads:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddAd = () => {
    setEditingAd(null)
    setFormData({
      title: '',
      description: '',
      clickUrl: '',
      price: 0,
      startDate: '',
      endDate: '',
      status: 'active'
    })
    setSelectedFile(null)
    setImagePreview(null)
    setShowModal(true)
  }

  const handleEditAd = (ad: AdBanner) => {
    setEditingAd(ad)
    setFormData({
      title: ad.title,
      description: ad.description,
      clickUrl: ad.clickUrl,
      price: ad.price,
      startDate: ad.startDate.split('T')[0],
      endDate: ad.endDate.split('T')[0],
      status: ad.status === 'expired' ? 'inactive' : ad.status
    })
    setSelectedFile(null)
    setImagePreview(ad.imageUrl || null)
    setShowModal(true)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate using utility function
      const validation = validateImageFile(file)
      if (!validation.valid) {
        alert(validation.error)
        e.target.value = '' // Clear the input
        return
      }
      
      setSelectedFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const formDataToSend = new FormData()
      
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value.toString())
      })
      
      if (selectedFile) {
        formDataToSend.append('image', selectedFile)
      }

      const url = editingAd 
        ? `/api/admin/ads/${editingAd.id}`
        : '/api/admin/ads'
      
      const method = editingAd ? 'PUT' : 'POST'

      console.log('Sending request to:', url, 'with method:', method)
      
      const response = await fetch(url, {
        method,
        body: formDataToSend
      })
      
      console.log('Response status:', response.status)
      console.log('Response headers:', response.headers)

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Server error response:', errorText)
        let errorData
        try {
          errorData = JSON.parse(errorText)
        } catch {
          errorData = { error: errorText }
        }
        throw new Error(errorData.details || errorData.error || `Server error: ${response.status}`)
      }

      await fetchAds()
      setShowModal(false)
    } catch (err) {
      console.error('Error saving ad:', err)
      
      // Try to extract error details from response
      let errorMessage = 'Failed to save ad. Please try again.'
      if (err instanceof Error) {
        errorMessage = `Failed to save ad: ${err.message}`
      }
      
      alert(errorMessage)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteAd = async (ad: AdBanner) => {
    if (!confirm(`Are you sure you want to delete "${ad.title}"?`)) return

    try {
      const response = await fetch(`/api/admin/ads/${ad.id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Failed to delete ad')
      }

      setAds(ads.filter(a => a.id !== ad.id))
    } catch (err) {
      console.error('Error deleting ad:', err)
      alert('Failed to delete ad. Please try again.')
    }
  }

  const handleToggleStatus = async (ad: AdBanner) => {
    const newStatus = ad.status === 'active' ? 'inactive' : 'active'
    
    try {
      const response = await fetch(`/api/admin/ads/${ad.id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      })

      if (!response.ok) {
        throw new Error('Failed to update status')
      }

      setAds(ads.map(a => a.id === ad.id ? { ...a, status: newStatus } : a))
    } catch (err) {
      console.error('Error updating status:', err)
      alert('Failed to update ad status. Please try again.')
    }
  }

  const stats = {
    total: ads.length,
    active: ads.filter(a => a.status === 'active').length,
    inactive: ads.filter(a => a.status === 'inactive').length,
    expired: ads.filter(a => a.status === 'expired').length,
    totalRevenue: ads.reduce((sum, ad) => sum + ad.price, 0)
  }

  if (loading) {
    return (
      <Container>
        <LoadingContainer>
          Loading ads...
        </LoadingContainer>
      </Container>
    )
  }

  return (
    <Container>
      <Header>
        <Title>Ads Management</Title>
        <AddButton onClick={handleAddAd}>
          <span>+</span>
          Add New Ad
        </AddButton>
      </Header>

      <Stats>
        <StatCard>
          <StatNumber>{stats.total}</StatNumber>
          <StatLabel>Total Ads</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>{stats.active}</StatNumber>
          <StatLabel>Active Ads</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>{stats.inactive}</StatNumber>
          <StatLabel>Inactive Ads</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>{stats.expired}</StatNumber>
          <StatLabel>Expired Ads</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>${stats.totalRevenue.toLocaleString()}</StatNumber>
          <StatLabel>Total Revenue</StatLabel>
        </StatCard>
      </Stats>

      {ads.length === 0 ? (
        <EmptyState>
          <div className="icon">📢</div>
          <div className="title">No advertisements yet</div>
          <div className="description">
            Create your first ad banner to start generating revenue
          </div>
          <AddButton onClick={handleAddAd} style={{ marginTop: '20px', display: 'inline-flex' }}>
            <span>+</span>
            Create First Ad
          </AddButton>
        </EmptyState>
      ) : (
        <AdsGrid>
          {ads.map(ad => (
            <AdCard key={ad.id}>
              <AdImage $src={ad.imageUrl}>
                <AdStatus $status={ad.status}>
                  {ad.status}
                </AdStatus>
                {!ad.imageUrl && '🖼️'}
              </AdImage>
              <AdContent>
                <AdTitle>{ad.title}</AdTitle>
                <AdDescription>{ad.description}</AdDescription>
                <AdMeta>
                  <div className="price">${ad.price}</div>
                  <div className="duration">
                    <div className="label">Duration:</div>
                    <div>
                      {new Date(ad.startDate).toLocaleDateString()} - {new Date(ad.endDate).toLocaleDateString()}
                    </div>
                  </div>
                </AdMeta>
                <div style={{ fontSize: '12px', color: '#6c757d', marginBottom: '15px' }}>
                  {ad.impressions.toLocaleString()} views • {ad.clicks} clicks
                </div>
                <AdActions>
                  <ActionButton
                    $variant="primary"
                    onClick={() => handleEditAd(ad)}
                  >
                    Edit
                  </ActionButton>
                  <ActionButton
                    $variant={ad.status === 'active' ? undefined : 'success'}
                    onClick={() => handleToggleStatus(ad)}
                  >
                    {ad.status === 'active' ? 'Deactivate' : 'Activate'}
                  </ActionButton>
                  <ActionButton
                    $variant="danger"
                    onClick={() => handleDeleteAd(ad)}
                  >
                    Delete
                  </ActionButton>
                </AdActions>
              </AdContent>
            </AdCard>
          ))}
        </AdsGrid>
      )}

      {showModal && (
        <Modal>
          <ModalContent>
            <ModalHeader>
              <h3>{editingAd ? 'Edit Advertisement' : 'Create New Advertisement'}</h3>
            </ModalHeader>
            <form onSubmit={handleSubmit}>
              <ModalBody>
                <FormGroup>
                  <label>Ad Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    placeholder="Enter ad title"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <label>Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Enter ad description"
                  />
                </FormGroup>

                <FormGroup>
                  <label>Click URL *</label>
                  <input
                    type="url"
                    value={formData.clickUrl}
                    onChange={(e) => setFormData({...formData, clickUrl: e.target.value})}
                    placeholder="https://example.com"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <label>Ad Image</label>
                  <div className="file-input-container">
                    <input
                      type="file"
                      accept={SUPPORTED_IMAGE_TYPES.join(',')}
                      onChange={handleFileSelect}
                    />
                    <div className="file-input-display">
                      <div className="icon">📎</div>
                      <div className="text">
                        {selectedFile ? selectedFile.name : 'Click to upload image'}
                      </div>
                      <div className="subtext">{FORMAT_DISPLAY_NAMES} up to 10MB</div>
                    </div>
                  </div>
                  {imagePreview && (
                    <div className="image-preview">
                      <img src={imagePreview} alt="Preview" />
                    </div>
                  )}
                </FormGroup>

                <FormGroup>
                  <label>Price ($) *</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value) || 0})}
                    placeholder="0.00"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <label>Start Date *</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <label>End Date *</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                    min={formData.startDate}
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <label>Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value as 'active' | 'inactive'})}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </FormGroup>
              </ModalBody>
              <ModalActions>
                <ActionButton
                  type="button"
                  onClick={() => setShowModal(false)}
                  disabled={submitting}
                >
                  Cancel
                </ActionButton>
                <ActionButton
                  type="submit"
                  $variant="primary"
                  disabled={submitting}
                >
                  {submitting ? 'Saving...' : (editingAd ? 'Update Ad' : 'Create Ad')}
                </ActionButton>
              </ModalActions>
            </form>
          </ModalContent>
        </Modal>
      )}
    </Container>
  )
}