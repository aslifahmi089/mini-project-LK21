import { useState } from 'react'

interface Props {
  src: string
  title: string
  className?: string
}

export default function Poster({ src, title, className = '' }: Props) {
  const [failed, setFailed] = useState(false)
  const empty = !src || src === 'N/A' || failed

  if (empty) {
    return (
      <div
        role="img"
        aria-label={`Poster ${title} tidak tersedia`}
        className={`flex items-center justify-center bg-linear-to-br from-stone-700 to-stone-900 text-3xl ${className}`}
      >
        🎬
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={`Poster film ${title}`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  )
}
