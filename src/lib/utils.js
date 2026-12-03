/**
 * Generate a URL-friendly slug from a title
 */
export function generateSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Calculate reading time based on word count
 * @param {string} content - HTML or plain text content
 * @param {number} wordsPerMinute - Reading speed (default: 190)
 * @returns {number} - Estimated reading time in minutes
 */
export function calculateReadingTime(content, wordsPerMinute = 190) {
  if (!content) return 1
  
  // Strip HTML tags and clean up the text
  const text = content
    .replace(/<[^>]*>/g, ' ')           // Remove HTML tags
    .replace(/&nbsp;/g, ' ')             // Replace &nbsp; with space
    .replace(/\s+/g, ' ')                // Normalize whitespace
    .trim()
  
  // Count actual words (split by whitespace and filter empty strings)
  const wordCount = text.split(/\s+/).filter(word => word.length > 0).length
  
  // Calculate reading time with minimum 1 minute
  const readingTime = Math.max(1, Math.ceil(wordCount / wordsPerMinute))
  
  return readingTime
}

/**
 * Format a date to a readable string in Indonesian
 */
export function formatDate(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

/**
 * Get initials from a name for avatar
 */
export function getInitials(name) {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

/**
 * Generate a consistent color for an avatar based on name
 */
export function getAvatarColor(name) {
  const colors = [
    'bg-sage',
    'bg-rose',
    'bg-peach',
    'bg-sage-dark'
  ]
  const index = name.length % colors.length
  return colors[index]
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (err) {
    console.error('Failed to copy:', err)
    return false
  }
}

/**
 * Share to WhatsApp
 */
export function shareToWhatsApp(title, url) {
  const text = encodeURIComponent(`${title} - ${url}`)
  window.open(`https://wa.me/?text=${text}`, '_blank')
}

/**
 * Share to Twitter/X
 */
export function shareToTwitter(title, url) {
  const text = encodeURIComponent(title)
  const shareUrl = encodeURIComponent(url)
  window.open(`https://twitter.com/intent/tweet?text=${text}&url=${shareUrl}`, '_blank')
}

/**
 * Read file content (for importing .txt or .md files)
 */
export function readFileContent(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target.result)
    reader.onerror = (e) => reject(e)
    reader.readAsText(file)
  })
}

/**
 * Universal line-break cleaner that handles both plain text and HTML-wrapped content
 * Reconstructs broken words from PDF/TXT exports and detects true paragraph breaks
 * Works even when content is already wrapped in <p> or <br> tags
 */
export function cleanBrokenLines(text) {
  if (!text) return ''

  let formatted = text

  // Step 1: Convert HTML tags back to newlines to unify processing
  // Replace </p><p> and <br> tags with newlines
  formatted = formatted.replace(/<\/p>\s*<p[^>]*>/gi, '\n')
  formatted = formatted.replace(/<br\s*\/?>/gi, '\n')
  
  // Strip remaining outer <p>, <pre>, <code> tags
  formatted = formatted.replace(/<\/?p[^>]*>/gi, '')
  formatted = formatted.replace(/<\/?pre[^>]*>/gi, '')
  formatted = formatted.replace(/<\/?code[^>]*>/gi, '')

  // Normalize line endings
  formatted = formatted.replace(/\r\n/g, '\n')
  formatted = formatted.replace(/\r/g, '\n')

  // Step 2: Rejoin hyphenated line breaks
  // "mengendap-\nendap" → "mengendap-endap", "gitu-\ngituan" → "gitu-gituan"
  formatted = formatted.replace(/([a-zA-Z])-\s*\n+\s*([a-zA-Z]+)/g, '$1-$2')

  // Step 3: Split into paragraphs by double newlines only
  const paragraphs = formatted.split(/\n\s*\n/)

  // Step 4: Within each paragraph, replace single newlines with spaces
  const cleanedParagraphs = paragraphs
    .map(para => para.trim().replace(/\n/g, ' '))
    .filter(para => para.length > 0)

  // Step 5: Wrap each paragraph in <p> tags
  const html = cleanedParagraphs
    .map(p => `<p>${p}</p>`)
    .join('\n')

  return html
}

/**
 * Smart formatter that reconstructs broken words and detects true paragraph breaks
 * Used for both .txt import and rendering legacy plain-text content
 * @deprecated Use cleanBrokenLines instead for better HTML handling
 */
export function formatPlainTextToHtml(text) {
  return cleanBrokenLines(text)
}

/**
 * Sanitize and format article content for display
 * ALWAYS cleans broken lines, even if content already has HTML tags
 */
export function sanitizeArticleContent(content) {
  if (!content) return ''
  
  // Always use cleanBrokenLines to handle both plain text and HTML-wrapped content
  // This ensures broken PDF/TXT line wraps are cleaned up even when already in <p> or <br> tags
  return cleanBrokenLines(content)
}

/**
 * Convert plain text file content to HTML paragraphs for the editor
 * Uses smart paragraph detection and word reconstruction
 */
export function convertTextToHtmlParagraphs(text) {
  if (!text) return ''
  return formatPlainTextToHtml(text)
}

/**
 * Check if excerpt is meaningfully different from content start
 * Returns true if excerpt should be displayed
 */
export function shouldDisplayExcerpt(excerpt, content) {
  if (!excerpt || !content) return false
  
  // Strip HTML tags from content for comparison
  const plainContent = content.replace(/<[^>]*>/g, '').trim()
  const plainExcerpt = excerpt.replace(/<[^>]*>/g, '').trim()
  
  // If excerpt is very short, always show it
  if (plainExcerpt.length < 50) return true
  
  // Check if the excerpt is essentially the same as the content start
  const contentStart = plainContent.substring(0, plainExcerpt.length + 50)
  
  // If excerpt appears at the very beginning of content, skip it
  if (contentStart.startsWith(plainExcerpt.substring(0, 100))) {
    return false
  }
  
  return true
}
