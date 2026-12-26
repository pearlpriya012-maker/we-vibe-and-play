// Extra watch-room link types: Google Drive, Internet Archive and direct video files.

// Returns an embeddable URL for Drive / Internet Archive page links, else null.
export function toExtraEmbedUrl(raw) {
  let u
  try { u = new URL(raw.trim()) } catch { return null }
  const host = u.hostname.replace(/^www\./, '')

  if (host === 'drive.google.com') {
    const id = u.pathname.match(/\/file\/d\/([\w-]+)/)?.[1]
      || (/^\/(open|uc)$/.test(u.pathname) ? u.searchParams.get('id') : null)
    if (!id) return null
    const key = u.searchParams.get('resourcekey')
    return `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview${key ? `?resourcekey=${encodeURIComponent(key)}` : ''}`
  }

  if (host === 'archive.org') {
    const id = u.pathname.match(/^\/(?:details|embed)\/([^/]+)/)?.[1]
    return id ? `https://archive.org/embed/${id}` : null
  }

  return null
}

// Video files the browser can play in a <video> tag
export function isVideoFileUrl(url) {
  try { return /\.(mp4|webm|m4v|ogv)$/i.test(new URL(url).pathname) } catch { return false }
}

export function isDriveOrArchiveUrl(url) {
  return /^https:\/\/(drive\.google\.com\/file\/|archive\.org\/embed\/)/.test(url || '')
}
