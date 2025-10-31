"use client"

import { useCallback, useMemo, useState } from 'react'
import { usePathname } from 'next/navigation'

type Props = {
  title: string
  teluguLyrics: string
  englishLyrics: string
}

function Button({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="nx-rounded nx-border nx-border-gray-200 nx-bg-white nx-px-3 nx-py-1.5 nx-text-sm nx-text-gray-800 hover:nx-bg-gray-50 dark:nx-border-neutral-800 dark:nx-bg-neutral-900 dark:nx-text-gray-200 dark:hover:nx-bg-neutral-800"
      type="button"
    >
      {children}
    </button>
  )
}

export default function SongActions({ title, teluguLyrics, englishLyrics }: Props) {
  const [status, setStatus] = useState<string>("")
  const pathname = usePathname()
  const all = useMemo(() => {
    const parts = [title, '', 'Telugu', teluguLyrics || '', '', 'English', englishLyrics || '']
    return parts.join('\n')
  }, [title, teluguLyrics, englishLyrics])

  const doCopy = useCallback(async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setStatus(`${label} copied`) // transient message
      setTimeout(() => setStatus(""), 1500)
    } catch (e) {
      setStatus('Copy failed')
      setTimeout(() => setStatus(""), 1500)
    }
  }, [])

  const doDownload = useCallback((text: string) => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${title.replace(/[^\w\-]+/g, '_')}.txt`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }, [title])

  const doShare = useCallback(async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.origin + pathname : pathname
    try {
      if (navigator.share) {
        await navigator.share({ title, text: title, url: shareUrl })
      } else {
        await navigator.clipboard.writeText(shareUrl)
        setStatus('Link copied')
        setTimeout(() => setStatus(""), 1500)
      }
    } catch {
      // ignore cancellation
    }
  }, [pathname, title])

  return (
    <div className="nx-mb-4 nx-flex nx-flex-wrap nx-items-center nx-gap-2">
      <Button onClick={() => doCopy(teluguLyrics || '', 'Telugu lyrics')}>Copy Telugu</Button>
      <Button onClick={() => doCopy(englishLyrics || '', 'English lyrics')}>Copy English</Button>
      <Button onClick={() => doCopy(all, 'All lyrics')}>Copy All</Button>
      <Button onClick={() => doDownload(all)}>Download .txt</Button>
      <Button onClick={doShare}>Share</Button>
      {status ? <span className="nx-text-xs nx-text-gray-500 dark:nx-text-gray-400">{status}</span> : null}
    </div>
  )
}

