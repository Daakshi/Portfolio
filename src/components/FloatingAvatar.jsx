import { useEffect, useRef, useState } from 'react'
import { motion, useSpring, useMotionValue } from 'framer-motion'

const AVATAR_SRC = '/daakshi-avatar.png'

/* Inner visuals — shared between traveling and locked renders */
function AvatarVisuals() {
  return (
    <>
      {/* Spinning conic ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full"
        style={{
          background: 'conic-gradient(from 0deg,#F8C8DC,#E6E6FA,#D8BFD8,#F8C8DC)',
          padding: '3px',
        }}
      >
        <div className="w-full h-full rounded-full bg-white" />
      </motion.div>

      {/* Dashed outer ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        className="absolute rounded-full border-2 border-dashed border-pink-200/50"
        style={{ inset: '-12px' }}
      />

      {/* Soft glow */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          inset: '-4px',
          background: 'radial-gradient(circle,#F8C8DC22 0%,transparent 70%)',
          filter: 'blur(8px)',
        }}
      />

      {/* Morphing blob avatar */}
      <motion.div
        animate={{
          borderRadius: [
            '60% 40% 30% 70%/60% 30% 70% 40%',
            '40% 60% 70% 30%/40% 70% 30% 60%',
            '60% 40% 30% 70%/60% 30% 70% 40%',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute overflow-hidden"
        style={{ inset: '4px', background: 'linear-gradient(135deg,#F8C8DC,#E6E6FA)' }}
      >
        <img
          src={AVATAR_SRC}
          alt="Daakshi"
          className="w-full h-full object-cover object-top"
          style={{ transform: 'scale(1.06)' }}
          draggable={false}
        />
      </motion.div>

      {/* Sparkles */}
      {[
        { top: '6%',  right: '4%',  delay: 0 },
        { bottom: '10%', left: '2%', delay: 1.2 },
        { top: '48%', right: '-6%', delay: 0.6 },
      ].map((pos, i) => (
        <motion.div
          key={i}
          animate={{ scale: [0.8, 1.4, 0.8], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: pos.delay }}
          className="absolute w-3 h-3 rounded-full"
          style={{
            ...pos,
            background:  i % 2 === 0 ? '#F8C8DC' : '#D8BFD8',
            boxShadow: `0 0 10px ${i % 2 === 0 ? '#F8C8DC' : '#D8BFD8'}`,
          }}
        />
      ))}
    </>
  )
}

export default function FloatingAvatar({ heroAnchorRef, aboutAnchorRef }) {
  // Springs only used during travel phase
  const x    = useMotionValue(0)
  const y    = useMotionValue(0)
  const size = useMotionValue(340)
  const sx    = useSpring(x,    { stiffness: 110, damping: 26, mass: 1 })
  const sy    = useSpring(y,    { stiffness: 110, damping: 26, mass: 1 })
  const sSize = useSpring(size, { stiffness: 95,  damping: 28 })

  const heroPos     = useRef(null)
  const aboutPos    = useRef(null)
  const isLockedRef = useRef(false)

  const [ready,     setReady]     = useState(false)
  // 'hidden' | 'traveling' | 'locked'
  const [phase,     setPhase]     = useState('hidden')
  const [lockStyle, setLockStyle] = useState({})

  // ── measure anchors ────────────────────────────────────────────────
  const measure = () => {
    if (!heroAnchorRef?.current || !aboutAnchorRef?.current) return
    const hr = heroAnchorRef.current.getBoundingClientRect()
    const ar = aboutAnchorRef.current.getBoundingClientRect()

    heroPos.current = {
      cx:   hr.left + hr.width  / 2,
      cy:   hr.top  + window.scrollY + hr.height / 2,
      size: Math.min(hr.width, hr.height),
    }
    aboutPos.current = {
      cx:   ar.left + ar.width  / 2,
      cy:   ar.top  + window.scrollY + ar.height / 2,
      size: Math.min(ar.width,  ar.height),
      // bottom of the About section — used to hide avatar when scrolled past
      sectionBottom: ar.top  + window.scrollY + ar.height * 3,
    }
    isLockedRef.current = false
    setPhase('hidden')
    setReady(true)
  }

  useEffect(() => {
    const t = setTimeout(measure, 350)
    window.addEventListener('resize', measure)
    return () => { clearTimeout(t); window.removeEventListener('resize', measure) }
  }, [heroAnchorRef, aboutAnchorRef])

  // ── scroll handler ─────────────────────────────────────────────────
  useEffect(() => {
    if (!ready) return

    const onScroll = () => {
      if (!heroPos.current || !aboutPos.current) return

      const h      = heroPos.current
      const a      = aboutPos.current
      const scroll = window.scrollY
      const vh     = window.innerHeight

      // Scroll positions that define the travel window
      const heroLeave   = h.cy - vh * 0.6   // avatar starts moving
      const aboutArrive = a.cy - vh * 0.6   // avatar locks here

      // ── HERO LOCKED ────────────────────────────────────────────────
      if (scroll <= heroLeave) {
         if (phase !== 'hero-locked') {
           const sz  = h.size
           const scx = h.cx
           const scy = h.cy - scroll // screen Y of hero anchor right now

           setLockStyle({
             left:   scx - sz / 2,
             top:    scy - sz / 2,
             width:  sz,
             height: sz,
           })
           setPhase('hero-locked')
         }
         // When locked at hero, we still need to update its position relative to the screen
         // as the user scrolls within the hero section, before the 'leave' threshold.
         const scy = h.cy - scroll
         setLockStyle(prev => ({ ...prev, top: scy - h.size / 2 }))
         return
      }


      // ── t: 0 = at hero, 1 = at about ──────────────────────────────
      let t = 0
      if      (scroll <= heroLeave)   t = 0
      else if (scroll >= aboutArrive) t = 1
      else {
        t = (scroll - heroLeave) / (aboutArrive - heroLeave)
        t = t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2
      }

      // ── ABOUT LOCKED ─────────────────────────────────────────────────────
      if (t >= 1) {
        if (phase !== 'about-locked') {
          // Capture screen coords for About section
          const sz  = a.size
          const scx = a.cx
          const scy = a.cy - scroll

          setLockStyle({
            left:   scx - sz / 2,
            top:    scy - sz / 2,
            width:  sz,
            height: sz,
          })
          setPhase('about-locked')
        }
        // Update its position relative to the screen as user scrolls past about section
        const scy = a.cy - scroll
        setLockStyle(prev => ({ ...prev, top: scy - a.size / 2 }))
        return
      }

      // ── TRAVELING ──────────────────────────────────────────────────
      const cx      = h.cx + (a.cx - h.cx) * t
      const cy      = h.cy + (a.cy - h.cy) * t - scroll
      const curSize = h.size + (a.size - h.size) * t

      x.set(cx - curSize / 2)
      y.set(cy - curSize / 2)
      size.set(curSize)
      setPhase('traveling')
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [ready, phase])

  if (!ready || phase === 'hidden') return null

  // ── LOCKED: plain <div>, zero Framer Motion involvement ────────────
  if (phase === 'hero-locked' || phase === 'about-locked') {
    return (
      <div
        style={{
          position: 'fixed',
          zIndex: 15,
          pointerEvents: 'none',
          ...lockStyle,
        }}
      >
        <AvatarVisuals />
      </div>
    )
  }

  // ── TRAVELING: motion.div with springs ─────────────────────────────
  return (
    <motion.div
      style={{
        position: 'fixed',
        left: sx,
        top:  sy,
        width:  sSize,
        height: sSize,
        zIndex: 15,
        pointerEvents: 'none',
      }}
    >
      <AvatarVisuals />
    </motion.div>
  )
}
