import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

/* ─── Grain texture ──────────────────────────────────────────────────────── */
const GRAIN = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.06'/%3E%3C/svg%3E")`

/* ─── Projects data ──────────────────────────────────────────────────────── */
const projects = [
  {
    title: 'AdAura',
    tagline: 'AI-powered UGC ad generator.',
    description: 'AdAura is an AI-powered UGC ad generator that creates short video ads from product images and descriptions using AI avatars. It leverages Google Gemini and Veo3 for content and video generation, with a React-based frontend.',
    tech: ['React', 'Gemini', 'Veo3'],
    image: '/projects/adaura.jpeg',        // ← drop your screenshot here
    paintColors: ['#d4b8e0', '#e8c4d8', '#c4d4e8'],
    paint: 'linear-gradient(135deg, #d4b8e0 0%, #e8c4d8 55%, #c4d4e8 100%)',
    live: 'https://github.com/Daakshi/AdAura-studio',
  },
  {
    title: 'Portfolio Website',
    tagline: 'Art and code, intertwined.',
    description: 'Portfolio Website is a modern, responsive personal site built with React to showcase my projects, skills, and experience through an interactive and visually engaging interface.',
    tech: ['React', 'Tailwind', 'Framer Motion'],
    image: '/projects/portfolio.png',
    paintColors: ['#e6e6fa', '#f8c8dc', '#d8c8f0'],
    paint: 'linear-gradient(135deg, #e6e6fa 0%, #f8c8dc 55%, #d8bfd8 100%)',
    live: 'https://daakshiportfolio.vercel.app/',
  },
  {
    title: 'Vibe With Krishna',
    tagline: 'Devotional lyrics, gracefully presented.',
    description: 'Lyrics Website is a custom-built platform for displaying and managing song lyrics with a clean, user-friendly interface, built using Next.js, React, and Neon DB.',
    tech: ['Next.js', 'React', 'Neon DB'],
    image: '/projects/vibewithkrishna.png',
    paintColors: ['#fdd5b1', '#f9c4b8', '#fce4c4'],
    paint: 'linear-gradient(135deg, #fdd5b1 0%, #f5b8c4 55%, #fce4c4 100%)',
    live: 'https://vibewithkrishna.vercel.app/',
  },
  {
    title: 'Finance Pro',
    tagline: 'Intelligent budgeting and planning.',
    description: 'It is a full-stack web app for intelligent budgeting, expense tracking, and AI-driven financial planning, built using PHP, MySQL, JavaScript, HTML, and CSS.',
    tech: ['PHP', 'MySQL', 'JavaScript'],
    image: '/projects/financepro.jpeg',
    paintColors: ['#c8e6c9', '#a5d6a7', '#81c784'],
    paint: 'linear-gradient(135deg, #c8e6c9 0%, #a5d6a7 55%, #81c784 100%)',
    live: 'https://github.com/Daakshi/Finance-Pro',
  }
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
  const [revealed, setRevealed] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, margin: '-60px' })

  const fromLeft = index % 2 === 0

  const handleClick = (e) => {
    if (!revealed) {
      e.preventDefault()
      setRevealed(true)
    }
  }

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
        onClick={handleClick}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.985 }}
        className="group block rounded-3xl overflow-hidden cursor-pointer"
        style={{
          boxShadow: hovered || revealed
            ? '0 32px 72px rgba(180,150,200,0.3), 0 10px 32px rgba(248,200,220,0.25)'
            : '0 6px 32px rgba(216,191,216,0.2), 0 2px 10px rgba(248,200,220,0.1)',
          transition: 'box-shadow 0.55s ease, transform 0.3s ease',
          background: 'white',
        }}
      >
        {/* ── Image canvas (responsive, 16:9) ─────────────────────────────── */}
        <div className="relative w-full overflow-hidden flex items-center justify-center" style={{ aspectRatio: '16/9' }}>

          {/* Art Gallery Frame container */}
          <div className="relative w-full h-full overflow-hidden z-0">
            {/* Actual screenshot image - fit to width */}
            <img
              src={project.image}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              onError={e => { e.currentTarget.style.display = 'none' }}
            />
          </div>

          {/* Grain on background */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ backgroundImage: GRAIN, backgroundSize: '200px 200px', opacity: 0.3 }}
          />

          {/* Decorative blobs (fallback / always on, layered under image) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-[-1]">
            <div className="absolute -top-[10%] -right-[10%] w-[25vw] h-[25vw] max-w-[14rem] max-h-[14rem] rounded-full opacity-30"
              style={{ background: project.paintColors[0], filter: 'blur(28px)' }} />
            <div className="absolute -bottom-[10%] -left-[10%] w-[30vw] h-[30vw] max-w-[16rem] max-h-[16rem] rounded-full opacity-25"
              style={{ background: project.paintColors[2], filter: 'blur(36px)' }} />
            {/* Big number watermark */}
            <span
              className="absolute bottom-[2%] right-[5%] font-heading font-bold select-none"
              style={{
                fontSize: 'clamp(5rem, 12vw, 9rem)', lineHeight: 1,
                color: 'rgba(0,0,0,0.04)',
                letterSpacing: '-0.04em',
              }}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          {/* ── Paint overlay — wipes left→right on reveal ─────────────── */}
          <motion.div
            initial={false}
            animate={revealed || hovered ? { x: '105%' } : { x: '0%' }}
            transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 z-10"
            style={{ background: project.paint }}
          >
            <Brushstrokes />
            {/* Grain on overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ backgroundImage: GRAIN, backgroundSize: '200px 200px', opacity: 0.7 }}
            />
            {/* Hover to Reveal Hint */}
            <motion.div 
              animate={revealed || hovered ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-[1.5rem]"
            >
              <motion.span
                animate={{ scale: [1, 1.05, 1], rotate: [-2, 2, -2] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="text-[clamp(3.5rem,6vw,4.5rem)] drop-shadow-xl"
              >
                🎨
              </motion.span>
              <span className="text-[clamp(0.85rem,1.5vw,1rem)] font-body text-white/95 tracking-[0.35em] uppercase font-medium drop-shadow-md">
                Hover to Reveal
              </span>
            </motion.div>
          </motion.div>

          {/* ── Revealed overlay (View Project text on hover) ─────────────── */}
          <AnimatePresence>
            {revealed && hovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 z-20 flex flex-col justify-end p-[5%]"
                style={{
                  background: 'linear-gradient(to top, rgba(10,5,20,0.5) 0%, transparent 50%)',
                }}
              >
                <motion.span
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0.1 }}
                  className="self-start inline-flex items-center gap-[0.5rem] text-[clamp(0.75rem,1.5vw,0.875rem)] font-body font-semibold text-white px-[1rem] py-[0.5rem] rounded-full"
                  style={{
                    background: 'rgba(255,255,255,0.18)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.3)',
                  }}
                >
                  View Project <span className="text-[1.1em]">→</span>
                </motion.span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Card footer ────────────────────────────────────────────────── */}
        <div className="px-[5%] py-[4%]" style={{ background: 'rgba(255,255,255,0.98)' }}>
          <div className="flex items-start justify-between gap-[1rem] mb-[0.5rem]">
            <div>
              <h3 className="text-[clamp(1.1rem,2.5vw,1.3rem)] md:text-xl font-heading font-semibold text-gray-800 leading-tight">
                {project.title}
              </h3>
            </div>
            <motion.span
              animate={hovered || revealed ? { x: 4, opacity: 1 } : { x: 0, opacity: 0.5 }}
              transition={{ duration: 0.3 }}
              className="text-pink-400 text-[clamp(1.2rem,2.5vw,1.4rem)] flex-shrink-0 mt-[0.125rem]"
            >
              ↗
            </motion.span>
          </div>
          <p className="text-[clamp(0.85rem,1.8vw,0.95rem)] font-body text-gray-600 leading-relaxed mb-[1rem]">
            {project.description}
          </p>
          {/* Tech pills */}
          <div className="flex flex-wrap gap-[0.5rem]">
            {project.tech.map(t => (
              <span
                key={t}
                className="text-[clamp(0.65rem,1.5vw,0.75rem)] font-body px-[0.75rem] py-[0.25rem] rounded-full font-medium text-gray-600 whitespace-nowrap"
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
          className="text-center mb-[4rem]"
        >
          <span className="inline-block text-[clamp(0.75rem,1.5vw,0.875rem)] font-body font-medium text-pink-400 tracking-widest uppercase mb-[0.75rem]">
            Gallery
          </span>
          <h2 className="text-[clamp(2rem,5vw,3rem)] font-heading font-bold text-gray-800">
            Selected <span className="text-gradient">Works</span>
          </h2>
          <div
            className="mt-[1rem] mx-auto w-[4rem] h-[0.25rem] rounded-full"
            style={{ background: 'linear-gradient(90deg, #F8C8DC, #D8BFD8)' }}
          />
          <p className="mt-[1.25rem] text-[clamp(0.9rem,2vw,1rem)] font-body text-gray-500 max-w-md mx-auto italic">
            Each piece tells a story — explore them like a canvas.
          </p>
        </motion.div>

        {/* ── 2-column grid ──────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[2rem] lg:gap-[2.5rem]">
          {projects.map((project, i) => (
            <CanvasCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* Hint */}
        <motion.p
          animate={headerInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-[4rem] text-center text-[clamp(0.8rem,1.5vw,0.875rem)] font-body text-gray-400 italic tracking-wide"
        >
          ✦ Hover any canvas to reveal the work within ✦
        </motion.p>
      </div>
    </section>
  )
}
