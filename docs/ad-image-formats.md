# Ad Image Format Support

## Supported Formats

The ads management system supports the following image formats for advertisement banners:

### ✅ Supported Formats:
- **PNG** (`.png`) - Best for images with transparency or sharp graphics
- **JPEG/JPG** (`.jpg`, `.jpeg`) - Best for photographs and complex images
- **WebP** (`.webp`) - Modern format with excellent compression
- **GIF** (`.gif`) - Supports animation and transparency

### 📏 File Size Limits:
- **Maximum size**: 10 MB per image
- **Recommended**: Keep images under 2-3 MB for better performance

### ✨ Format Benefits:

#### PNG
- Lossless compression
- Supports transparency
- Great for logos, graphics with text
- Larger file sizes

#### JPEG/JPG
- Excellent for photographs
- Good compression ratios
- No transparency support
- Widely supported

#### WebP
- Superior compression (25-35% smaller than JPEG)
- Supports transparency and animation
- Modern browsers only
- Best overall choice for web

#### GIF
- Supports animation
- Limited to 256 colors
- Good for simple animations
- Larger file sizes for complex images

### 🔧 Implementation Details:

#### Client-side validation:
- File type checking using MIME types
- File size validation
- Real-time preview generation

#### Server-side validation:
- Double validation of MIME types
- File size limits enforced
- Automatic file extension correction

#### File handling:
- Unique filename generation using UUIDs
- Proper extension mapping from MIME types
- Safe file storage in `/public/uploads/ads/`

### 💡 Best Practices:

1. **Use WebP when possible** - Best compression and quality
2. **Optimize images before upload** - Reduce file sizes
3. **Consider your audience** - WebP support in older browsers
4. **Use PNG for graphics** - Logos, text overlays, transparency
5. **Use JPEG for photos** - Natural images, complex scenes

### 🚀 Upload Process:

1. Select image file in admin dashboard
2. Client-side validation runs automatically
3. Preview is generated for review
4. Server validates file on upload
5. File is stored with unique name
6. Database record is created with image URL

All validations ensure only safe, supported image formats are accepted while providing the best user experience for ad management.