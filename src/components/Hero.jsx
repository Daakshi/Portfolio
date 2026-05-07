import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: 'easeOut' },
  }),
}

function Blob({ className, delay = 0 }) {
  return (
    <motion.div
      animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
      transition={{ duration: 7 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
      className={`absolute rounded-[60%_40%_30%_70%/60%_30%_70%_40%] opacity-60 blur-2xl pointer-events-none ${className}`}
    />
  )
}

// ── Typewriter for the H1 + subheading ──────────────────────────────────────
const HEADING_PREFIX = "Hi, I'm "
const HEADING_NAME   = "Daakshi"
const ROLES      = ['Frontend Developer', 'Creative Designer', 'UI Enthusiast']
const TYPE_SPEED = 70    // ms per character typed
const DEL_SPEED  = 35    // ms per character deleted (faster feels snappier)
const PAUSE_FULL = 1800  // ms pause after fully typing a role
const PAUSE_NEXT = 350   // ms pause before typing next role
const CHAR_DELAY = 55    // ms between each character (H1)
const PHASE_GAP  = 180   // extra pause between heading & subheading

function TypewriterHeading() {
  // phase: 'idle' | 'heading' | 'done' | 'roles'
  const [phase, setPhase]           = useState('idle')
  const [hText, setHText]           = useState('')
  const [showCursor, setShowCursor] = useState(true)

  const fullHeading = HEADING_PREFIX + HEADING_NAME

  // Small startup delay so the typing is clearly seen on every load
  useEffect(() => {
    const t = setTimeout(() => setPhase('heading'), 400)
    return () => clearTimeout(t)
  }, [])

  // Type heading
  useEffect(() => {
    if (phase !== 'heading') return
    if (hText.length < fullHeading.length) {
      const t = setTimeout(() => setHText(fullHeading.slice(0, hText.length + 1)), CHAR_DELAY)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setPhase('done'), PHASE_GAP)
    return () => clearTimeout(t)
  }, [phase, hText, fullHeading])

  // ── Cycling roles state ──────────────────────────────────────────────────
  const [roleIndex,  setRoleIndex]  = useState(0)
  const [roleText,   setRoleText]   = useState('')
  // subPhase: 'wait' | 'typing' | 'pausing' | 'deleting'
  const [subPhase,   setSubPhase]   = useState('wait')
  const [roleCursor, setRoleCursor] = useState(true)

  const currentRole = ROLES[roleIndex]

  // Start the cycling loop once H1 is done
  useEffect(() => {
    if (phase !== 'done' && phase !== 'roles') return
    if (phase === 'done') { setPhase('roles'); return }
  }, [phase])

  // Typing role characters
  useEffect(() => {
    if (phase !== 'roles') return
    if (subPhase === 'wait') {
      const t = setTimeout(() => setSubPhase('typing'), PAUSE_NEXT)
      return () => clearTimeout(t)
    }
    if (subPhase === 'typing') {
      if (roleText.length < currentRole.length) {
        const t = setTimeout(() => setRoleText(currentRole.slice(0, roleText.length + 1)), TYPE_SPEED)
        return () => clearTimeout(t)
      }
      // fully typed → pause before deleting
      const t = setTimeout(() => setSubPhase('deleting'), PAUSE_FULL)
      return () => clearTimeout(t)
    }
    if (subPhase === 'deleting') {
      if (roleText.length > 0) {
        const t = setTimeout(() => setRoleText(roleText.slice(0, -1)), DEL_SPEED)
        return () => clearTimeout(t)
      }
      // fully deleted → move to next role
      setRoleIndex(i => (i + 1) % ROLES.length)
      setSubPhase('wait')
    }
  }, [phase, subPhase, roleText, currentRole])

  // Blink cursor for roles row (always on)
  useEffect(() => {
    if (phase !== 'roles') return
    const t = setInterval(() => setRoleCursor(p => !p), 530)
    return () => clearInterval(t)
  }, [phase])

  // Blink cursor while typing H1; stop when H1 done
  useEffect(() => {
    if (phase === 'done' || phase === 'roles') { setShowCursor(false); return }
    const t = setInterval(() => setShowCursor(p => !p), 530)
    return () => clearInterval(t)
  }, [phase])

  // Split hText into prefix + name portions for separate styling
  const typedPrefix = hText.slice(0, Math.min(hText.length, HEADING_PREFIX.length))
  const typedName   = hText.length > HEADING_PREFIX.length
    ? hText.slice(HEADING_PREFIX.length)
    : ''
  const nameComplete = typedName.length === HEADING_NAME.length

  return (
    <>
      {/* H1 — always rendered to hold layout space */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="text-5xl sm:text-6xl md:text-7xl font-heading font-bold leading-tight"
      >
        {typedPrefix}
        {(typedName || (phase !== 'heading' && phase !== 'idle')) && (
          <span className="text-gradient relative">
            {typedName}
            {nameComplete && (
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="absolute -bottom-1 left-0 right-0 h-1 rounded-full origin-left"
                style={{ background: 'linear-gradient(90deg, #F8C8DC, #D8BFD8)' }}
              />
            )}
          </span>
        )}
        {/* blinking cursor during idle + heading phases */}
        {(phase === 'idle' || phase === 'heading') && (
          <span
            className="inline-block w-[3px] h-[0.85em] ml-1 rounded-sm align-middle"
            style={{
              background: 'linear-gradient(135deg, #d88ea4, #a788a7)',
              opacity: showCursor ? 1 : 0,
              transition: 'opacity 0.1s',
              verticalAlign: 'middle',
            }}
          />
        )}
      </motion.h1>

      {/* Cycling subheading — appears after H1 is done */}
      <AnimatePresence>
        {(phase === 'done' || phase === 'roles') && (
          <motion.p
            key="subheading"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-2xl sm:text-3xl font-heading font-light italic flex items-baseline gap-0 flex-wrap"
          >
            {/* static prefix */}
            <span className="text-gray-500 mr-2">I'm a</span>
            {/* cycling gradient role */}
            <span
              className="font-semibold not-italic"
              style={{
                background: 'linear-gradient(135deg, #d88ea4 0%, #a788a7 50%, #8888cc 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {roleText}
            </span>
            {/* always-on blinking cursor */}
            <span
              className="inline-block w-[2.5px] h-[0.85em] ml-1 rounded-sm"
              style={{
                background: 'linear-gradient(135deg, #d88ea4, #a788a7)',
                opacity: roleCursor ? 1 : 0,
                transition: 'opacity 0.12s',
                verticalAlign: 'baseline',
                alignSelf: 'center',
              }}
            />
          </motion.p>
        )}
      </AnimatePresence>
    </>
  )
}

/**
 * heroAnchorRef – passed from App, marks the exact spot where the
 * floating avatar should appear in the Hero section.
 */
export default function Hero({ heroAnchorRef }) {
  return (
    <section id="hero" className="relative min-h-screen bg-hero-gradient flex items-center overflow-hidden">
      {/* Background blobs */}
      <Blob className="w-96 h-96 bg-pink-200 -top-20 -left-20" delay={0} />
      <Blob className="w-80 h-80 bg-lavender-200 top-1/3 -right-16" delay={1.5} />
      <Blob className="w-64 h-64 bg-pink-100 bottom-0 left-1/3" delay={3} />

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #D8BFD8 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 pt-28 pb-16 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* ── Left: Text ─────────────────────────────── */}
          <div className="flex flex-col gap-6">
            {/* Availability badge */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={0}
              className="inline-flex items-center gap-2 glass rounded-full px-5 py-2.5 w-fit border border-pink-200/50"
            >
              <span className="w-2 h-2 rounded-full bg-pink-300 animate-pulse" />
              <span className="text-sm font-body text-gray-700">Available for opportunities</span>
            </motion.div>

            {/* Heading + Subheading — typewriter */}
            <TypewriterHeading />

            {/* Bio */}
            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={3}
              className="text-base font-body text-gray-700 leading-relaxed max-w-md"
            >
              I craft beautiful digital experiences at the intersection of code and creativity.
              From pixel-perfect UIs to expressive designs — every project is a canvas.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={4}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="#projects"
                onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                id="hero-view-projects-btn"
                className="px-7 py-3.5 rounded-full font-body font-semibold text-white text-sm shadow-md hover:shadow-lg transition-all duration-200"
                style={{ background: 'linear-gradient(135deg, #F8C8DC, #D8BFD8)' }}
              >
                View Projects ✦
              </motion.a>
              <motion.a
                href="/daakshi.pdf"
                download
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                id="hero-download-resume-btn"
                className="px-7 py-3.5 rounded-full font-body font-medium text-sm text-gray-800 border border-pink-200 glass hover:border-pink-300 transition-all duration-200"
              >
                Download Resume ↓
              </motion.a>
            </motion.div>


          </div>

          {/* ── Right: Avatar anchor ─────────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.3 }}
            className="relative flex items-center justify-center"
            style={{ minHeight: '420px' }}
          >
            {/*
              Decorative concentric rings – these stay static;
              the FloatingAvatar renders on top of them.
            */}
            <div className="relative flex items-center justify-center w-full h-full">
              {/* Outer ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="absolute rounded-full border border-pink-200/30"
                style={{ width: '420px', height: '420px', borderStyle: 'dashed' }}
              />
              {/* Mid ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="absolute rounded-full border border-lavender-200/40"
                style={{ width: '380px', height: '380px' }}
              />
              {/* Gradient fill */}
              <div
                className="absolute rounded-full"
                style={{ width: '340px', height: '340px', background: 'radial-gradient(circle at 40% 40%, #F8C8DC33, #E6E6FA22, transparent 70%)' }}
              />

              {/*
                ★ The anchor div — the FloatingAvatar centres itself here.
                It must be a real, in-flow element so getBoundingClientRect works.
                We make it invisible (no bg, no border) — just a sized box.
              */}
              <div
                ref={heroAnchorRef}
                className="relative z-10"
                style={{ width: '340px', height: '340px' }}
                aria-hidden="true"
              />

              {/* Floating labels — z-25 so they sit above the avatar (z-15) */}
              <motion.div
                animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-6 right-8 glass rounded-full px-4 py-2 text-xs font-medium text-pink-600 border border-pink-200"
                style={{ zIndex: 25 }}
              >
                ✦ Creative
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0], x: [0, -4, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute bottom-10 left-4 glass rounded-full px-4 py-2 text-xs font-medium border border-lavender-200"
                style={{ color: '#6A4C80', zIndex: 25 }}
              >
                ✦ Designer
              </motion.div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
                className="absolute bottom-20 right-2 glass rounded-full px-4 py-2 text-xs font-medium border border-pink-100"
                style={{ color: '#9E809E', zIndex: 25 }}
              >
                ✦ Developer
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-xs font-body text-gray-600 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-pink-300 to-transparent" />
      </motion.div>
    </section>
  )
}
