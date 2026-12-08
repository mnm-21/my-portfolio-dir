interface ProjectMediaProps {
  src?: string
  alt: string
  className?: string
  controls?: boolean
}

export default function ProjectMedia({ src, alt, className, controls = false }: ProjectMediaProps) {
  if (!src) {
    return (
      <div className={`${className ?? ''} abstract-project-media`} role="img" aria-label={alt}>
        <span />
        <span />
        <span />
      </div>
    )
  }

  const youtubeId = src.match(/^https:\/\/(?:www\.)?youtube\.com\/watch\?v=([\w-]{11})/)?.[1]
  if (youtubeId) {
    const params = new URLSearchParams({ autoplay: controls ? '0' : '1', mute: '1', loop: '1', playlist: youtubeId, controls: controls ? '1' : '0', playsinline: '1', rel: '0' })
    return <iframe className={className} src={`https://www.youtube.com/embed/${youtubeId}?${params}`} title={alt} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
  }

  const isVideo = /\.(mp4|webm|mov)$/i.test(src)

  if (isVideo) {
    return (
      <video
        className={className}
        autoPlay={!controls}
        controls={controls}
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={alt}
      >
        <source src={src} type="video/mp4" />
      </video>
    )
  }

  return <img className={className} src={src} alt={alt} loading="lazy" />
}
