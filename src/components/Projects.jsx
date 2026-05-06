import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

/* ─── Grain texture ──────────────────────────────────────────────────────── */
const GRAIN = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.06'/%3E%3C/svg%3E")`

/* ─── Projects data ──────────────────────────────────────────────────────── */
const projects = [
  {
    title: 'AdAura Dashboard',
    tagline: 'Where data meets cinematic design.',
    description: 'A cinematic ad analytics dashboard with scroll-driven animations and a vibrant design system.',
    tech: ['React', 'CSS Animations', 'Dashboard'],
    image: '/projects/adaura.png',        // ← drop your screenshot here
    paintColors: ['#d4b8e0', '#e8c4d8', '#c4d4e8'],
    paint: 'linear-gradient(135deg, #d4b8e0 0%, #e8c4d8 55%, #c4d4e8 100%)',
    live: '#',
  },
  {
    title: 'Bhajanamrit',
    tagline: 'Devotion, beautifully rendered.',
    description: 'Full-stack devotional content platform with rich UI, media management, and admin panel.',
    tech: ['React', 'Node.js', 'MySQL', 'Express'],
    image: '/projects/bhajanamrit.png',
    paintColors: ['#fdd5b1', '#f9c4b8', '#fce4c4'],
    paint: 'linear-gradient(135deg, #fdd5b1 0%, #f5b8c4 55%, #fce4c4 100%)',
    live: '#',
  },
  {
    title: 'Lyrics Platform',
    tagline: 'Every word, elegantly found.',
    description: 'Modern lyrics browsing platform with lyrics-based search and a sleek animated UI.',
    tech: ['React', 'Express', 'MySQL', 'Framer Motion'],
    image: '/projects/lyrics.png',
    paintColors: ['#f8c8dc', '#e0c8f8', '#c8d8f8'],
    paint: 'linear-gradient(135deg, #f8c8dc 0%, #e6c8f8 55%, #c8d8f8 100%)',
    live: '#',
  },
  {
    title: 'Portfolio Website',
    tagline: 'Art and code, intertwined.',
    description: 'This very portfolio — smooth animations, elegant design, and responsive layout.',
    tech: ['React', 'Tailwind', 'Framer Motion', 'Vite'],
    image: '/projects/portfolio.png',
    paintColors: ['#e6e6fa', '#f8c8dc', '#d8c8f0'],
    paint: 'linear-gradient(135deg, #e6e6fa 0%, #f8c8dc 55%, #d8bfd8 100%)',
    live: '#',
  },
]

/* ─── Brushstroke decorations on the paint overlay ──────────────────────── */
function Brushstrokes() {
  return (
    <div className="absolute inset-0 overflow-hidden opacity-25 pointer-events-none">
      {[15, 38, 60, 78, 92].map((top, i) => (
        <div
          key={i}
          className="absolute w-full rounded-full"
          style={{
            top: `${top}%`,
            height: `${10 + i * 4}px`,
            background: `rgba(255,255,255,${0.18 + i * 0.06})`,
            transform: `rotate(${-1.2 + i * 0.4}deg) scaleX(${0.8 + i * 0.06})`,
            transformOrigin: 'left center',
            filter: 'blur(3px)',
          }}
        />
      ))}
    </div>
  )
}

/* ─── Canvas card (large, 16:9) ─────────────────────────────────────────── */
function CanvasCard({ project, index }) {
  const [hovered, setHovered] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, margin: '-60px' })

  const fromLeft = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: fromLeft ? -60 : 60, y: 30 }}
      animate={inView
        ? { opacity: 1, x: 0, y: 0 }
        : { opacity: 0, x: fromLeft ? -60 : 60, y: 30 }
      }
      transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94], delay: (index % 2) * 0.1 }}
    >
      <motion.a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileTap={{ scale: 0.985 }}
        className="group block rounded-3xl overflow-hidden cursor-pointer"
        style={{
          boxShadow: hovered
            ? '0 32px 72px rgba(180,150,200,0.3), 0 10px 32px rgba(248,200,220,0.25)'
            : '0 6px 32px rgba(216,191,216,0.2), 0 2px 10px rgba(248,200,220,0.1)',
          transition: 'box-shadow 0.55s ease',
          background: 'white',
        }}
      >
        {/* ── Image canvas (16:9) ─────────────────────────────────────── */}
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16/9' }}>

          {/* Actual screenshot image */}
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover object-top"
            onError={e => { e.currentTarget.style.display = 'none' }}
          />

          {/* Gradient fallback (shows if image missing) */}
          <div
            className="absolute inset-0"
            style={{ background: project.paint }}
          />

          {/* Grain */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ backgroundImage: GRAIN, backgroundSize: '200px 200px', opacity: 0.5 }}
          />

          {/* Decorative blobs (fallback / always on, layered under paint) */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-56 h-56 rounded-full opacity-30"
              style={{ background: project.paintColors[0], filter: 'blur(28px)' }} />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 rounded-full opacity-25"
              style={{ background: project.paintColors[2], filter: 'blur(36px)' }} />
            {/* Big number watermark */}
            <span
              className="absolute bottom-3 right-6 font-heading font-bold select-none"
              style={{
                fontSize: '9rem', lineHeight: 1,
                color: 'rgba(255,255,255,0.12)',
                letterSpacing: '-0.04em',
              }}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          {/* ── Paint overlay — wipes left→right on hover ─────────────── */}
          <motion.div
            animate={hovered ? { x: '105%' } : { x: '0%' }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 z-10"
            style={{ background: project.paint }}
          >
            <Brushstrokes />
            {/* Grain on overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ backgroundImage: GRAIN, backgroundSize: '200px 200px', opacity: 0.7 }}
            />
            {/* Hint */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <motion.span
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                className="text-5xl drop-shadow"
              >
                🎨
              </motion.span>
              <span className="text-xs font-body text-white/70 tracking-[0.25em] uppercase font-medium">
                Hover to Reveal
              </span>
            </div>
          </motion.div>

          {/* ── Revealed overlay (title + CTA over image) ─────────────── */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, delay: 0.4 }}
                className="absolute inset-0 z-20 flex flex-col justify-end p-7"
                style={{
                  background: 'linear-gradient(to top, rgba(10,5,20,0.65) 0%, rgba(10,5,20,0.2) 50%, transparent 100%)',
                }}
              >
                <motion.h3
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0.45 }}
                  className="text-2xl md:text-3xl font-heading font-semibold text-white mb-1 drop-shadow-lg"
                >
                  {project.title}
                </motion.h3>
                <motion.p
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0.52 }}
                  className="text-sm font-body text-white/75 italic mb-4 drop-shadow"
                >
                  {project.tagline}
                </motion.p>
                <motion.span
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0.58 }}
                  className="self-start inline-flex items-center gap-2 text-sm font-body font-semibold text-white px-4 py-2 rounded-full"
                  style={{
                    background: 'rgba(255,255,255,0.18)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.3)',
                  }}
                >
                  View Work <span className="text-base">→</span>
                </motion.span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Card footer ────────────────────────────────────────────────── */}
        <div className="px-7 py-5" style={{ background: 'rgba(255,255,255,0.98)' }}>
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <h3 className="text-lg font-heading font-semibold text-gray-800 leading-tight">
                {project.title}
              </h3>
              <p className="text-sm font-body text-gray-500 italic mt-0.5">{project.tagline}</p>
            </div>
            <motion.span
              animate={hovered ? { x: 4, opacity: 1 } : { x: 0, opacity: 0.5 }}
              transition={{ duration: 0.3 }}
              className="text-pink-400 text-xl flex-shrink-0 mt-1"
            >
              ↗
            </motion.span>
          </div>
          <p className="text-sm font-body text-gray-600 leading-relaxed mb-4">
            {project.description}
          </p>
          {/* Tech pills */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map(t => (
              <span
                key={t}
                className="text-xs font-body px-3 py-1 rounded-full font-medium text-gray-600"
                style={{
                  background: 'linear-gradient(135deg, rgba(248,200,220,0.18), rgba(216,191,216,0.15))',
                  border: '1px solid rgba(216,191,216,0.45)',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.a>
    </motion.div>
  )
}

/* ─── Section ────────────────────────────────────────────────────────────── */
export default function Projects() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: false, margin: '-60px' })

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #fdf6fa 0%, #f9f0ff 40%, #f0f4ff 100%)' }}
    >
      {/* Ambient blobs */}
      <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-pink-200/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-80 h-80 rounded-full bg-lavender-200/15 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* ── Header ─────────────────────────────────────────────────────── */}
        <motion.div
          ref={headerRef}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-body font-medium text-pink-400 tracking-widest uppercase mb-3">
            Gallery
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-800">
            Selected <span className="text-gradient">Works</span>
          </h2>
          <div
            className="mt-4 mx-auto w-16 h-1 rounded-full"
            style={{ background: 'linear-gradient(90deg, #F8C8DC, #D8BFD8)' }}
          />
          <p className="mt-5 text-base font-body text-gray-500 max-w-md mx-auto italic">
            Each piece tells a story — explore them like a canvas.
          </p>
        </motion.div>

        {/* ── 2-column grid ──────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project, i) => (
            <CanvasCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* Hint */}
        <motion.p
          animate={headerInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-16 text-center text-sm font-body text-gray-400 italic tracking-wide"
        >
          ✦ Hover any canvas to reveal the work within ✦
        </motion.p>
      </div>
    </section>
  )
}
