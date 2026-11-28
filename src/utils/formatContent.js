/**
 * Complete article content sanitizer for clean rendering
 * Handles legacy HTML, messy .txt/PDF imports, and broken line wraps
 * 
 * @param {string} raw - Raw content from database or file import
 * @param {string} title - Article title to detect/remove duplicate headers
 * @returns {string} Clean HTML with proper <p> tags
 */
export function formatArticleContent(raw = '', title = '') {
  if (!raw) return ''

  let text = raw

  // Step 1: Replace all non-breaking spaces with regular spaces
  text = text.replace(/&nbsp;/g, ' ')
  text = text.replace(/\u00A0/g, ' ')

  // Step 2: Convert HTML tags to newlines and strip all HTML
  // Convert </p><p> and <br> to double newlines (paragraph breaks)
  text = text.replace(/<\/p>\s*<p[^>]*>/gi, '\n\n')
  text = text.replace(/<br\s*\/?>/gi, '\n\n')
  
  // Strip all HTML tags and inline styles
  text = text.replace(/<\/?pre[^>]*>/gi, '')
  text = text.replace(/<\/?code[^>]*>/gi, '')
  text = text.replace(/<\/?span[^>]*>/gi, '')
  text = text.replace(/<\/?div[^>]*>/gi, '')
  text = text.replace(/<\/?p[^>]*>/gi, '')
  text = text.replace(/ style="[^"]*"/gi, '')
  
  // Normalize line endings
  text = text.replace(/\r\n/g, '\n')
  text = text.replace(/\r/g, '\n')

  // Step 3: Remove duplicate title/header line if it appears at the start
  if (title) {
    const lines = text.split('\n')
    const firstLine = lines[0]?.trim().toLowerCase()
    const titleLower = title.toLowerCase()
    
    // Check if first line is the title or a subtitle pattern
    if (firstLine === titleLower || 
        firstLine.startsWith('sebuah cerpen') ||
        firstLine.startsWith('karya:') ||
        firstLine.match(/^oleh:/i)) {
      lines.shift() // Remove first line
      text = lines.join('\n')
    }
  }

  // Step 4: Rejoin hyphenated line breaks
  // "mengendap-\nendap" → "mengendap-endap"
  // "gitu-\ngituan" → "gitu-gituan"
  // "Alun-\nAlun" → "Alun-Alun"
  text = text.replace(/([a-zA-Z])-\s*\n+\s*([a-zA-Z]+)/g, '$1-$2')

  // Step 5: Split into paragraphs on blank lines
  const paragraphs = text.split(/\n\s*\n+/)

  // Step 6: Clean each paragraph
  const cleanedParagraphs = paragraphs
    .map(para => {
      // Replace single newlines with spaces
      let cleaned = para.trim().replace(/\n/g, ' ')
      // Collapse multiple spaces into one
      cleaned = cleaned.replace(/\s+/g, ' ')
      return cleaned
    })
    .filter(para => para.length > 0)

  // Step 7: Wrap each paragraph in <p> tags
  const html = cleanedParagraphs
    .map(p => `<p>${p}</p>`)
    .join('\n')

  return html
}
