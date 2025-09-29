/**
 * Supported image formats for ad banners
 */
export const SUPPORTED_IMAGE_TYPES = [
  'image/png',
  'image/jpg', 
  'image/jpeg',
  'image/webp',
  'image/gif'
] as const

export const SUPPORTED_IMAGE_EXTENSIONS = [
  'png',
  'jpg',
  'jpeg', 
  'webp',
  'gif'
] as const

/**
 * Maximum file size for ad images (10MB)
 */
export const MAX_IMAGE_SIZE = 10 * 1024 * 1024 // 10MB in bytes

/**
 * Human-readable format names for display
 */
export const FORMAT_DISPLAY_NAMES = 'PNG, JPG, WebP, GIF'

/**
 * Validates if a file type is supported for ad images
 */
export function isValidImageType(mimeType: string): boolean {
  return SUPPORTED_IMAGE_TYPES.includes(mimeType as any)
}

/**
 * Validates if a file size is within limits
 */
export function isValidImageSize(size: number): boolean {
  return size <= MAX_IMAGE_SIZE
}

/**
 * Gets the proper file extension based on MIME type
 */
export function getExtensionFromMimeType(mimeType: string, originalExtension?: string): string {
  switch (mimeType) {
    case 'image/jpeg':
      return ['jpg', 'jpeg'].includes(originalExtension?.toLowerCase() || '') 
        ? originalExtension!.toLowerCase() 
        : 'jpg'
    case 'image/png':
      return 'png'
    case 'image/webp':
      return 'webp'
    case 'image/gif':
      return 'gif'
    default:
      return originalExtension?.toLowerCase() || 'jpg'
  }
}

/**
 * Client-side validation for image files
 */
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  if (!isValidImageType(file.type)) {
    return {
      valid: false,
      error: `Please select a valid image file (${FORMAT_DISPLAY_NAMES})`
    }
  }

  if (!isValidImageSize(file.size)) {
    return {
      valid: false,
      error: `File size must be less than ${Math.round(MAX_IMAGE_SIZE / (1024 * 1024))}MB`
    }
  }

  return { valid: true }
}