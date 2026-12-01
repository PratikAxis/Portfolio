import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Play, RotateCcw } from 'lucide-react'
import { useMotion } from '../hooks/useMotion'

const SLIDE_MS = 1850

export default function MediaShowcase({ media, title, videoRef }) {
  const slides = media.slides || []
  const videoIdx = slides.length
  const total = slides.length + (media.video ? 1 : 0)

  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
  const [paused, setPaused] = useState(false)
  const [playingVideo, setPlayingVideo] = useState(false)
  const rootRef = useRef(null)
  const { motion } = useMotion()

  const isVideo = active === videoIdx

  // Pause auto-cycling when off-screen so it starts on slide 1 when the user scrolls here.
  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof IntersectionObserver === 'undefined') { setInView(true); return }
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Auto-advance swiftly through the screenshots and rest on the demo video at the end.
  useEffect(() => {
    if (!motion || !inView || paused || playingVideo || isVideo) return
    const id = setTimeout(() => {
      setActive(i => (i + 1 < total ? i + 1 : i))
    }, SLIDE_MS)
    return () => clearTimeout(id)
  }, [active, motion, inView, paused, playingVideo, isVideo, total])

  const go = next => {
    if (next !== videoIdx && videoRef?.current && !videoRef.current.paused) {
      videoRef.current.pause()
    }
    setActive((next + total) % total)
  }

  const jumpToVideo = () => {
    setActive(videoIdx)
    requestAnimationFrame(() => {
      videoRef?.current?.play().catch(() => {})
    })
  }

  const currentSlide = slides[active]
  const dur = motion ? 'duration-[420ms]' : 'duration-0'

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="select-none"
    >
      {/* Main Stage */}
      <div
        className="relative overflow-hidden bg-[#06070a] aspect-[4/5] sm:aspect-[2878/1510]"
        style={{
          backgroundImage:
            'radial-gradient(62% 72% at 50% 48%, rgba(185, 199, 255, 0.11) 0%, rgba(185, 199, 255, 0.03) 45%, transparent 75%)',
        }}
      >
        {/* Screenshots Coverflow */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-all ease-[cubic-bezier(0.22,1,0.36,1)] ${dur} ${
            isVideo ? 'pointer-events-none scale-[0.96] opacity-0' : 'scale-100 opacity-100'
          }`}
          aria-hidden={isVideo}
        >
          {slides.map((s, idx) => {
            const d = idx - active
            const abs = Math.abs(d)
            const hidden = abs > 2
            const tx = d * 68
            const scale = d === 0 ? 1 : abs === 1 ? 0.84 : 0.7
            const opacity = d === 0 ? 1 : abs === 1 ? 0.44 : abs === 2 ? 0.14 : 0
            const z = 30 - abs * 5

            return (
              <button
                key={s.src}
                type="button"
                onClick={() => (d === 0 ? go(idx + 1) : go(idx))}
                tabIndex={hidden || isVideo ? -1 : 0}
                aria-label={`View ${s.label} screen`}
                style={{
                  zIndex: z,
                  opacity,
                  transform: `translate3d(${tx}%, 0, 0) scale(${scale})`,
                  willChange: 'transform, opacity',
                }}
                className={`group/phone absolute h-[86%] sm:h-[88%] aspect-[866/1518] rounded-[22px] sm:rounded-[26px] overflow-hidden transition-all ease-[cubic-bezier(0.22,1,0.36,1)] ${dur} ${
                  d === 0
                    ? 'ring-1 ring-accent/40 shadow-[0_28px_70px_rgba(0,0,0,0.85)] cursor-pointer'
                    : 'ring-1 ring-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.65)] hover:opacity-75 cursor-pointer'
                } ${hidden ? 'pointer-events-none' : ''}`}
              >
                <img
                  src={s.src}
                  alt={`${title} — ${s.label}: ${s.caption}`}
                  width="866"
                  height="1518"
                  loading="lazy"
                  decoding="async"
                  className="!h-full !w-full object-cover"
                />
              </button>
            )
          })}
        </div>

        {/* Final Slide: Demo Video */}
        {media.video && (
          <div
            className={`absolute inset-0 flex items-center justify-center bg-[#030303] transition-all ease-[cubic-bezier(0.22,1,0.36,1)] ${dur} ${
              isVideo ? 'scale-100 opacity-100 z-40' : 'pointer-events-none scale-[1.03] opacity-0 z-0'
            }`}
            aria-hidden={!isVideo}
          >
            <video
              ref={videoRef}
              className="!h-full !w-full object-contain"
              controls
              preload="none"
              playsInline
              muted
              poster={media.poster}
              aria-label={`${title} demo recording`}
              onPlay={() => setPlayingVideo(true)}
              onPause={() => setPlayingVideo(false)}
              onEnded={() => setPlayingVideo(false)}
            >
              <source src={media.video} type="video/mp4" />
            </video>
          </div>
        )}
      </div>

      {/* Bottom Interactive Control Strip (never overlaps video controls) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-panel/95 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-baseline gap-3">
          <span className="label shrink-0 text-accent">
            {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <p className="truncate text-sm sm:text-[15px] text-paper">
            {isVideo ? 'Full Demo Video' : currentSlide?.label}
            <span className="hidden md:inline text-mute">
              {' '}— {isVideo ? 'Watch the complete walkthrough' : currentSlide?.caption}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Segmented progress dots + Video pill */}
          <div className="flex items-center" role="group" aria-label={`${title} gallery slides`}>
            {slides.map((s, idx) => {
              const cur = idx === active
              const past = idx < active
              return (
                <button
                  key={s.src}
                  type="button"
                  aria-pressed={cur}
                  aria-label={`Slide ${idx + 1}: ${s.label}`}
                  onClick={() => go(idx)}
                  className="flex h-6 min-w-[24px] items-center justify-center px-1"
                >
                  <span
                    className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                      cur ? 'w-7 bg-white/20' : past ? 'w-2.5 bg-accent/60 hover:bg-accent' : 'w-2.5 bg-white/20 hover:bg-white/45'
                    }`}
                  >
                    {cur && (
                      <span
                        key={`${active}-${paused}-${inView}`}
                        style={{ '--slide-ms': `${SLIDE_MS}ms`, animationPlayState: paused || !inView ? 'paused' : 'running' }}
                        className="slide-progress block h-full w-full rounded-full bg-accent"
                      />
                    )}
                  </span>
                </button>
              )
            })}
            {media.video && (
              <button
                type="button"
                aria-pressed={isVideo}
                onClick={jumpToVideo}
                className={`ml-1.5 inline-flex min-h-[28px] items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium tracking-wide transition-colors ${
                  isVideo
                    ? 'border-accent bg-accent text-ink'
                    : 'border-line text-paper/80 hover:border-accent hover:text-paper'
                }`}
              >
                <Play size={11} className="fill-current" aria-hidden="true" />
                Video
              </button>
            )}
          </div>

          {/* Prev / Next or Replay */}
          <div className="flex items-center gap-1 border-l border-line pl-2 sm:pl-3">
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Previous slide"
              className="rounded-full p-1.5 text-mute transition-colors hover:bg-white/10 hover:text-paper"
            >
              <ChevronLeft size={16} />
            </button>
            {isVideo ? (
              <button
                type="button"
                onClick={() => go(0)}
                aria-label="Replay screenshots"
                title="Replay screenshots"
                className="rounded-full p-1.5 text-mute transition-colors hover:bg-white/10 hover:text-paper"
              >
                <RotateCcw size={15} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => go(active + 1)}
                aria-label="Next slide"
                className="rounded-full p-1.5 text-mute transition-colors hover:bg-white/10 hover:text-paper"
              >
                <ChevronRight size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
