'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'

const GIF_COUNT = 5

export default function FooterCat() {
  const [gifIndex, setGifIndex] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const checkScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 220
      if (atBottom) setRevealed(true)
    }

    const raf = requestAnimationFrame(() => {
      setGifIndex(Math.floor(Math.random() * GIF_COUNT) + 1)
      checkScroll()
    })

    window.addEventListener('scroll', checkScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', checkScroll)
    }
  }, [])

  const cycleGif = () => {
    setGifIndex((prev) => {
      if (!prev) return 1
      let next = Math.floor(Math.random() * GIF_COUNT) + 1
      if (next === prev) next = (prev % GIF_COUNT) + 1
      return next
    })
  }

  return (
    <footer
      className={`mt-10 flex items-center justify-center overflow-hidden transition-all duration-1000 ease-out ${
        revealed ? 'h-[132px] opacity-100' : 'h-0 opacity-0'
      }`}
    >
      {gifIndex !== null && (
        <button
          type="button"
          onClick={cycleGif}
          title="Click for another GIF"
          aria-label="Easter Egg GIF, click to cycle"
          className="py-4 cursor-pointer hover:scale-[1.04] active:scale-[0.98] transition-transform duration-150"
        >
          <Image
            src={`/gifs/gif-${gifIndex}.gif`}
            alt="Easter Egg"
            width={100}
            height={100}
            unoptimized
            className="w-[100px] h-[100px] rounded-[8px] object-cover border border-border-subtle bg-surface"
          />
        </button>
      )}
    </footer>
  )
}
