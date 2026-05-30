import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './Hero.css'
import Navbar from './Navbar'

const Hero = () => {
  const heroRef   = useRef(null)
  const canvasRef = useRef(null)
  const audioRef = useRef(null)
  const shouldResumeAudioRef = useRef(false)
  const userStoppedAudioRef = useRef(false)
  const mouseRef  = useRef({ x: -9999, y: -9999 })
  const smoothRef = useRef({ x: -9999, y: -9999 })
  const trailRef  = useRef([])
  const [isAudioPlaying, setIsAudioPlaying] = useState(false)

  const isHeroInViewport = () => {
    const hero = heroRef.current
    if (!hero) return false
    const rect = hero.getBoundingClientRect()
    const viewport = window.innerHeight || document.documentElement.clientHeight
    return rect.top < viewport * 0.65 && rect.bottom > viewport * 0.35
  }

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [])

  useEffect(() => {
    const hero   = heroRef.current
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')

    const TRAIL_LENGTH = 60
    const HEAD_RADIUS  = 180

    const bottom = new Image()
    const top    = new Image()
    bottom.src = '/images/twoo.jpg'
    top.src    = '/images/one.png'

    const resize = () => {
      canvas.width  = hero.offsetWidth
      canvas.height = hero.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Draw image to cover the destination rect while preserving aspect ratio (like CSS `background-size: cover`).
    const drawImageCover = (img, ctx, dx, dy, dw, dh) => {
      const iw = img.naturalWidth || img.width
      const ih = img.naturalHeight || img.height
      const scale = Math.max(dw / iw, dh / ih)
      const sw = dw / scale
      const sh = dh / scale
      const sx = Math.max(0, (iw - sw) / 2)
      const sy = Math.max(0, (ih - sh) / 2)
      ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh)
    }

    const onMove = (e) => {
      const rect = hero.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }
    hero.addEventListener('mousemove', onMove)

    let rafId

    const draw = () => {
      const { width, height } = canvas

      const s = smoothRef.current
      const m = mouseRef.current
      s.x += (m.x - s.x) * 0.13
      s.y += (m.y - s.y) * 0.13

      trailRef.current.unshift({ x: s.x, y: s.y })
      if (trailRef.current.length > TRAIL_LENGTH) {
        trailRef.current.length = TRAIL_LENGTH
      }

      const trail = trailRef.current
      ctx.clearRect(0, 0, width, height)

      drawImageCover(bottom, ctx, 0, 0, width, height)

      const offscreen = document.createElement('canvas')
      offscreen.width  = width
      offscreen.height = height
      const off = offscreen.getContext('2d')

      for (let i = 0; i < trail.length; i++) {
        const t     = 1 - i / trail.length
        const r     = HEAD_RADIUS * (0.25 + 0.75 * t)
        const alpha = Math.pow(t, 1.5)
        off.beginPath()
        off.arc(trail[i].x, trail[i].y, r, 0, Math.PI * 2)
        off.fillStyle = `rgba(0,0,0,${alpha})`
        off.fill()
      }

      off.globalCompositeOperation = 'source-in'
      drawImageCover(top, off, 0, 0, width, height)

      ctx.drawImage(offscreen, 0, 0)

      // 3. cursor head glow — golden bat-signal tint
      if (trail.length > 0) {
        const head = trail[0]
        const glow = ctx.createRadialGradient(
          head.x, head.y, 0,
          head.x, head.y, HEAD_RADIUS * 1.4
        )
        glow.addColorStop(0,   'rgba(232, 180, 30, 0.22)')
        glow.addColorStop(0.5, 'rgba(232, 180, 30, 0.10)')
        glow.addColorStop(1,   'rgba(0,0,0,0)')
        ctx.beginPath()
        ctx.arc(head.x, head.y, HEAD_RADIUS * 1.4, 0, Math.PI * 2)
        ctx.fillStyle = glow
        ctx.fill()
      }
      rafId = requestAnimationFrame(draw)
    }

    let loaded = 0
    const onLoad = () => { if (++loaded === 2) draw() }
    bottom.onload = onLoad
    top.onload    = onLoad

    return () => {
      hero.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    const hero = heroRef.current
    const audio = audioRef.current
    if (!hero || !audio) return

    audio.loop = true

    const attemptPlay = () => {
      if (userStoppedAudioRef.current || !isHeroInViewport()) return
      if (!audio.paused) return
      audio.play().then(() => {
        setIsAudioPlaying(true)
        shouldResumeAudioRef.current = true
      }).catch(() => {
        setIsAudioPlaying(false)
      })
    }

    const onEnded = () => {
      setIsAudioPlaying(false)
      shouldResumeAudioRef.current = false
    }

    const onPlay = () => {
      setIsAudioPlaying(true)
    }

    const onPause = () => {
      setIsAudioPlaying(false)
    }

    const onVisibilityChange = () => {
      if (document.hidden && !audio.paused) {
        shouldResumeAudioRef.current = !userStoppedAudioRef.current
        audio.pause()
        setIsAudioPlaying(false)
        return
      }

      if (!document.hidden) {
        attemptPlay()
      }
    }

    const onUserGesture = (event) => {
      const path = typeof event?.composedPath === 'function' ? event.composedPath() : []
      const clickedAudioButton = path.some((node) => {
        return node && typeof node.matches === 'function' && node.matches('.st-audio-btn')
      })
      if (clickedAudioButton) return

      window.setTimeout(() => {
        attemptPlay()
      }, 0)
    }

    audio.addEventListener('ended', onEnded)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    document.addEventListener('visibilitychange', onVisibilityChange)
    window.addEventListener('pointerdown', onUserGesture, { passive: true })

    if (typeof IntersectionObserver === 'undefined') {
      attemptPlay()
      return () => {
        audio.removeEventListener('ended', onEnded)
        audio.removeEventListener('play', onPlay)
        audio.removeEventListener('pause', onPause)
        document.removeEventListener('visibilitychange', onVisibilityChange)
        window.removeEventListener('pointerdown', onUserGesture)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isInHero = entry.isIntersecting && entry.intersectionRatio >= 0.35

        if (!isInHero) {
          if (!audio.paused) {
            shouldResumeAudioRef.current = !userStoppedAudioRef.current
            audio.pause()
            setIsAudioPlaying(false)
          }
          return
        }

        if (userStoppedAudioRef.current) return

        if (shouldResumeAudioRef.current || audio.paused) attemptPlay()
      },
      { threshold: [0, 0.35, 0.6, 1] },
    )

    observer.observe(hero)
    attemptPlay()

    return () => {
      observer.disconnect()
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('pointerdown', onUserGesture)
    }
  }, [])

  const toggleHeroAudio = () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      userStoppedAudioRef.current = false
      shouldResumeAudioRef.current = true
      audio.play().then(() => {
        setIsAudioPlaying(true)
      }).catch(() => {
        setIsAudioPlaying(false)
      })
      return
    }

    userStoppedAudioRef.current = true
    shouldResumeAudioRef.current = false
    audio.pause()
    setIsAudioPlaying(false)
  }

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } },
  }

  const item = {
    hidden:  { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 70, damping: 12 } },
  }

  const navbarVariant = {
    hidden:  { y: -100, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 80, damping: 14 } },
  }

  return (
    <div id="hero" className="hero" ref={heroRef}>

      <canvas ref={canvasRef} className="hero-canvas" />
      <audio ref={audioRef} preload="metadata">
        <source src="/testimonals/batman_audio.mpeg" type="audio/mpeg" />
      </audio>

      <motion.div variants={navbarVariant} initial="hidden" animate="visible">
        <Navbar />
      </motion.div>

      <motion.div
        className="hero-content"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* LEFT */}
        <motion.div className="left" variants={item}>
          <motion.span className="st-eyebrow" variants={item}
            style={{ fontFamily: "'Cinzel', serif", letterSpacing: '0.25em' }}>
            SANJAY
          </motion.span>
          <h1 className="st-title"
            style={{ fontFamily: "'Bebas Neue', 'Cinzel Decorative', cursive", letterSpacing: '0.05em' }}>
            THE INNOVATOR
          </h1>
          <motion.p className="st-desc" variants={item}
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: 'italic' }}>
            He is vision. He is determination.
            Born from a dream, forged through discipline — a builder of technology, a mentor to future engineers, and a creator of solutions. He wears no cape, carries no superpower, and fears nothing but a world where innovation stands still.
          </motion.p>
          <motion.button className="st-btn" variants={item}
            style={{ fontFamily: "'Cinzel', serif", letterSpacing: '0.2em' }}
            type="button"
            aria-label="Enter the Dark — go to contact"
            onClick={() => {
              const el = document.getElementById('contact')
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
          >
            Enter the Dark
          </motion.button>

          <motion.button
            className="st-audio-btn"
            variants={item}
            type="button"
            onClick={toggleHeroAudio}
            aria-label={isAudioPlaying ? 'Pause Batman audio' : 'Play Batman audio'}
            style={{ fontFamily: "'Cinzel', serif", letterSpacing: '0.16em' }}
          >
            {isAudioPlaying ? 'Pause Bat Signal' : 'Play Bat Signal'}
          </motion.button>
        </motion.div>

        {/* RIGHT */}
        <motion.div className="right" variants={item}>
          <motion.span className="st-eyebrow right-eyebrow" variants={item}
            style={{ fontFamily: "'Cinzel', serif", letterSpacing: '0.25em' }}>
            SANJAY
          </motion.span>
          <h1 className="st-title"
            style={{ fontFamily: "'Bebas Neue', 'Cinzel Decorative', cursive", letterSpacing: '0.05em' }}>
            The Man<br />Behind the Mask
          </h1>
          <motion.p className="st-text" variants={item}
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: 'italic' }}>
            Billionaire by day. Guardian by night. Every scar a lesson,
            every shadow a weapon. He doesn't kill — but the darkness obeys him.
            Can one man's will hold a city together when evil never sleeps?
          </motion.p>
        </motion.div>
      </motion.div>

    </div>
  )
}

export default Hero