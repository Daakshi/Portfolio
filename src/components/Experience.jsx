import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const timelineItems = [
  {
    year: '2025-2026',
    type: 'competition',
    icon: '🏆',
    title: 'Hackathons & Competitions',
    org: 'Smart India Hackathon | Matrix 3.0 (IITM)',
    description: 'Participated in Smart India Hackathon, gaining experience in real-world problem solving and teamwork. Secured 3rd position in Matrix 3.0 (IITM), showcasing technical and problem-solving skills.',
    tags: ['Problem Solving', 'Teamwork', 'Hackathons'],
  },
  {
    year: '2024',
    type: 'education',
    icon: '💻',
    title: 'BCA – Bachelor of Computer Applications',
    org: 'IITM, Janakpuri, New Delhi',
    description: 'Currently pursuing BCA with a focus on web development and programming. Actively building projects that combine technical skills with creative, user-friendly design.',
    tags: ['Web Dev', 'Programming', 'UI/UX'],
  },
  {
    year: '2024',
    type: 'education',
    icon: '🏫',
    title: 'Higher Secondary (Non-Medical)',
    org: 'PKR Jain Sr. Sec. Public School, Ambala',
    description: 'Completed higher secondary education in the non-medical stream with 91.4%. Built a strong academic foundation while developing analytical thinking and an early interest in creativity and design.',
    tags: ['91.4% Score', 'Science', 'Analytical Thinking'],
  },
]

const typeColors = {
  education: { dot: '#F8C8DC', bg: 'bg-pink-50 border-pink-200', badge: 'bg-pink-100 text-pink-500', glow: 'rgba(248,200,220,0.4)' },
  competition: { dot: '#E6E6FA', bg: 'bg-blue-50 border-blue-200', badge: 'bg-blue-100 text-blue-400', glow: 'rgba(230,230,250,0.5)' },
  project:   { dot: '#D8BFD8', bg: 'bg-purple-50 border-purple-200', badge: 'bg-purple-100 text-purple-500', glow: 'rgba(216,191,216,0.4)' },
}

// ── Each card observes its own viewport entry (once: false → bidirectional) ──
function TimelineItem({ item, index }) {
  const cardRef = useRef(null)
  const isInView = useInView(cardRef, { once: false, margin: '-60px' })
  const isLeft = index % 2 === 0
  const colors = typeColors[item.type]

  return (
    <div
      ref={cardRef}
      className={`relative flex ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row gap-4 md:gap-0`}
    >
      {/* Desktop spacer */}
      <div className="hidden md:block md:w-[46%]" />

      {/* Center timeline dot */}
      <div className="flex flex-col items-center md:absolute md:left-1/2 md:-translate-x-1/2 md:top-6">
        <motion.div
          animate={isInView
            ? { scale: [0, 1.3, 1], opacity: 1 }
            : { scale: 0, opacity: 0 }
          }
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="w-5 h-5 rounded-full border-4 border-white shadow-md z-10 flex-shrink-0"
          style={{ background: colors.dot }}
        />
      </div>

      {/* Card */}
      <div className={`md:w-[46%] ml-4 md:ml-0 ${isLeft ? 'md:pr-8' : 'md:pl-8'}`}>
        <motion.div
          animate={isInView
            ? { opacity: 1, x: 0, y: 0, scale: 1 }
            : { opacity: 0, x: isLeft ? -60 : 60, y: 20, scale: 0.95 }
          }
          transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
          whileHover={{
            scale: 1.03,
            y: -5,
            boxShadow: `0 16px 48px ${colors.glow}, 0 6px 20px rgba(248,200,220,0.2)`,
          }}
          className={`rounded-2xl p-6 md:p-8 border card-shadow cursor-default transition-colors duration-300 ${colors.bg}`}
          style={{ willChange: 'transform, opacity' }}
        >
          {/* Header row */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <motion.span
                animate={isInView ? { rotate: [0, -10, 10, 0], scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-xl"
              >
                {item.icon}
              </motion.span>
              <div>
                <h3 className="text-lg md:text-xl font-heading font-semibold text-gray-800">{item.title}</h3>
                <p className="text-sm font-body text-gray-700 mt-0.5">{item.org}</p>
              </div>
            </div>
            <motion.span
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className={`text-sm font-body font-medium px-3 py-1 rounded-full flex-shrink-0 ${colors.badge}`}
            >
              {item.year}
            </motion.span>
          </div>

          {/* Description */}
          <motion.p
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="text-base font-body text-gray-700 leading-relaxed mb-5 mt-2"
          >
            {item.description}
          </motion.p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag, ti) => (
              <motion.span
                key={tag}
                animate={isInView
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 8, scale: 0.9 }
                }
                transition={{ duration: 0.35, delay: 0.25 + ti * 0.08 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="text-sm font-body px-3 py-1 rounded-full glass border border-gray-200 text-gray-700 cursor-default transition-all"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default function Experience() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: false, margin: '-60px' })

  return (
    <section id="experience" className="section-padding relative overflow-hidden bg-gradient-to-b from-pink-50/30 to-white">
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-lavender-200/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-pink-200/20 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headerRef}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-body font-medium text-pink-400 tracking-widest uppercase mb-3">
            Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-800">
            Career & <span className="text-gradient">Experience</span>
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full" style={{ background: 'linear-gradient(90deg, #F8C8DC, #D8BFD8)' }} />
          <p className="mt-4 text-base font-body text-gray-600 max-w-md mx-auto">
            A timeline of my learning, projects, and milestones.
          </p>
        </motion.div>

        {/* Legend */}
        <motion.div
          animate={headerInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex justify-center gap-6 mb-12"
        >
          {[
            { type: 'education', label: 'Education', color: '#F8C8DC' },
            { type: 'competition', label: 'Competitions', color: '#E6E6FA' },
          ].map(item => (
            <div key={item.type} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
              <span className="text-xs font-body text-gray-700">{item.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line (desktop only) */}
          <motion.div
            animate={headerInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 origin-top"
            style={{ background: 'linear-gradient(to bottom, #F8C8DC, #D8BFD8, #E6E6FA)' }}
          />

          <div className="flex flex-col gap-12 md:gap-16">
            {timelineItems.map((item, i) => (
              <TimelineItem key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
