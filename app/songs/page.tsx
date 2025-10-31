import Link from 'next/link'
import songs from '../../songs_data.json'

type Song = {
  telugu_title?: string
  telugu_lyrics?: string
  english_title?: string
  english_lyrics?: string
}

export const metadata = {
  title: 'Songs',
  description: 'Browse all songs',
}

export default function SongsIndex() {
  const entries = Object.entries(songs as Record<string, Song>)
  const sanitize = (s: string) =>
    (s || '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/--+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 64) || 'song'
  const used = new Set<string>()
  const toPath = (raw: string) => {
    const base = sanitize(raw)
    let candidate = base
    let i = 2
    while (used.has(candidate)) candidate = `${base}-${i++}`
    used.add(candidate)
    return candidate
  }

  return (
    <div style={{ padding: '1rem' }}>
      <h1>All Songs</h1>
      <p>Total: {entries.length}</p>
      <ul>
        {entries.map(([rawSlug, s]) => {
          const slug = toPath(rawSlug)
          const title = s.english_title?.trim() || s.telugu_title?.trim() || rawSlug
          return (
            <li key={slug} style={{ margin: '0.25rem 0' }}>
              <Link href={`/songs/${slug}`}>{title}</Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
