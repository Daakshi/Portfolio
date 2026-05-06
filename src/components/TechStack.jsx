import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  SiHtml5, SiCss, SiReact, SiJavascript, SiPython, SiTailwindcss,
  SiMysql, SiGit, SiGithub, SiVercel,
  SiPandas, SiNumpy, SiCanva, SiPhp, SiDjango, SiC
} from 'react-icons/si'
import { TbBrandVscode } from 'react-icons/tb'

/* ─── Tech data by category ─────────────────────────────────────────────── */
const categories = ['All', 'Frontend', 'Backend', 'Design', 'Tools']

const techs = [
  // Frontend
  { name: 'HTML', icon: <SiHtml5 color="#E34F26" />, category: 'Frontend' },
  { name: 'CSS', icon: <SiCss color="#1572B6" />, category: 'Frontend' },
  { name: 'React', icon: <SiReact color="#61DAFB" />, category: 'Frontend' },
  { name: 'JavaScript', icon: <SiJavascript color="#F7DF1E" />, category: 'Frontend' },
  { name: 'Tailwind CSS', icon: <SiTailwindcss color="#06B6D4" />, category: 'Frontend' },
  // Backend
  { name: 'Python', icon: <SiPython color="#3776AB" />, category: 'Backend' },
  { name: 'MySQL', icon: <SiMysql color="#4479A1" />, category: 'Backend' },
  { name: 'PHP', icon: <SiPhp color="#777BB4" />, category: 'Backend' },
  { name: 'Django', icon: <SiDjango color="#092E20" />, category: 'Backend' },
  { name: 'C', icon: <SiC color="#A8B9CC" />, category: 'Backend' },
  { name: 'Pandas', icon: <SiPandas color="#150458" />, category: 'Backend' },
  { name: 'NumPy', icon: <SiNumpy color="#013243" />, category: 'Backend' },
  // Design
  { name: 'Canva', icon: <SiCanva color="#00C4CC" />, category: 'Design' },
  // Tools
  { name: 'Git', icon: <SiGit color="#F05032" />, category: 'Tools' },
  { name: 'GitHub', icon: <SiGithub color="#181717" />, category: 'Tools' },
  { name: 'VS Code', icon: <TbBrandVscode color="#007ACC" />, category: 'Tools' },
  { name: 'Vercel', icon: <SiVercel color="#000000" />, category: 'Tools' },
]

/* ─── Pill colors cycling in theme palette ──────────────────────────────── */
const PILL_STYLES = [
  { bg: 'rgba(248,200,220,0.18)', border: 'rgba(248,200,220,0.6)',  text: '#b05070' },
  { bg: 'rgba(216,191,216,0.18)', border: 'rgba(216,191,216,0.65)', text: '#7a5c8a' },
  { bg: 'rgba(230,230,250,0.22)', border: 'rgba(200,190,230,0.6)',  text: '#6060a0' },
  { bg: 'rgba(252,220,200,0.2)',  border: 'rgba(240,195,180,0.6)',  text: '#a06040' },
  { bg: 'rgba(200,230,220,0.2)',  border: 'rgba(180,215,205,0.6)',  text: '#407060' },
  { bg: 'rgba(220,210,250,0.2)',  border: 'rgba(195,185,235,0.6)',  text: '#5850a0' },
]

/* ─── Single tech pill ──────────────────────────────────────────────────── */
function TechPill({ tech, index, inView }) {
  const style = PILL_STYLES[index % PILL_STYLES.length]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.85, y: 16 }}
      exit={{ opacity: 0, scale: 0.85, y: 10 }}
      transition={{ duration: 0.38, delay: index * 0.045, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{
        scale: 1.1,
        y: -4,
        boxShadow: `0 8px 24px ${style.border}, 0 2px 8px rgba(216,191,216,0.3)`,
      }}
      whileTap={{ scale: 0.96 }}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 md:gap-4 md:px-8 md:py-4 rounded-full cursor-default select-none"
      style={{
        background: style.bg,
        border: `1.5px solid ${style.border}`,
        backdropFilter: 'blur(8px)',
        transition: 'box-shadow 0.3s ease',
      }}
    >
      <motion.span
        animate={{ rotate: [0, 6, -6, 0] }}
        transition={{ duration: 4 + (index % 5) * 0.7, repeat: Infinity, ease: 'easeInOut', delay: index * 0.12 }}
        className="text-base md:text-3xl leading-none"
        style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.08))' }}
      >
        {tech.icon}
      </motion.span>
      <span
        className="text-[10px] md:text-lg font-body font-semibold whitespace-nowrap"
        style={{ color: style.text }}
      >
        {tech.name}
      </span>
    </motion.div>
  )
}

/* ─── Section ────────────────────────────────────────────────────────────── */
export default function TechStack() {
  const [active, setActive] = useState('All')
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, margin: '-60px' })
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: false, margin: '-60px' })

  const filtered = active === 'All' ? techs : techs.filter(t => t.category === active)

  return (
    <section
      id="techstack"
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #fff 0%, #fef5fa 40%, #f5f0ff 100%)' }}
    >
      {/* Ambient blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-48 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(248,200,220,0.18) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-lavender-200/15 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto">

        {/* ── Header ───────────────────────────────────────────────────── */}
        <motion.div
          ref={headerRef}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-sm font-body font-medium text-pink-400 tracking-widest uppercase mb-3">
            Tools & Skills
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-800">
            My <span className="text-gradient">Tech Stack</span>
          </h2>
          <div
            className="mt-4 mx-auto w-16 h-1 rounded-full"
            style={{ background: 'linear-gradient(90deg, #F8C8DC, #D8BFD8)' }}
          />
        </motion.div>

        {/* ── Category filter tabs ─────────────────────────────────────── */}
        <motion.div
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex items-center justify-center gap-1 mb-12 flex-wrap"
        >
          {categories.map((cat, i) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="relative px-5 py-2 text-sm font-body font-medium rounded-full transition-all duration-300 focus:outline-none"
              style={{
                color: active === cat ? '#8a5070' : '#9ca3af',
                letterSpacing: '0.08em',
              }}
            >
              {active === cat && (
                <motion.div
                  layoutId="active-tab"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'linear-gradient(135deg, rgba(248,200,220,0.35), rgba(216,191,216,0.3))',
                    border: '1.5px solid rgba(248,200,220,0.6)',
                  }}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              {/* Divider between tabs (except last) */}
              {i < categories.length - 1 && active !== cat && active !== categories[i + 1] && (
                <span
                  className="absolute right-0 top-1/2 -translate-y-1/2 h-3 w-px opacity-30"
                  style={{ background: '#D8BFD8' }}
                />
              )}
              <span className="relative z-10">{cat.toUpperCase()}</span>
            </button>
          ))}
        </motion.div>

        {/* ── Pills grid (flex wrap, centered) ──────────────────────────── */}
        <div ref={ref} className="flex flex-wrap justify-center gap-2 md:gap-6 mt-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((tech, i) => (
              <TechPill key={tech.name} tech={tech} index={i} inView={inView} />
            ))}
          </AnimatePresence>
        </div>

        {/* ── Footer note ───────────────────────────────────────────────── */}
        <motion.p
          animate={headerInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-14 text-center text-sm font-body text-gray-400 italic tracking-wide"
        >
          Always learning, always growing ✨
        </motion.p>
      </div>
    </section>
  )
}
