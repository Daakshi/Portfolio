import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.65, ease: 'easeOut' },
  }),
}


/**
 * aboutAnchorRef – passed from App, marks where the FloatingAvatar
 * should settle once the user scrolls to the About section.
 */
export default function About({ aboutAnchorRef }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="section-padding relative overflow-hidden bg-gradient-to-b from-white to-pink-50/30">
      {/* Decorative blobs */}
      <div className="absolute top-10 right-10 w-40 h-40 rounded-full bg-lavender-200/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-pink-200/30 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-body font-medium text-pink-400 tracking-widest uppercase mb-3">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-800">
            The Person Behind the <span className="text-gradient">Code</span>
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full" style={{ background: 'linear-gradient(90deg, #F8C8DC, #D8BFD8)' }} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* ── Left: Avatar anchor ────────────────────────── */}
          <motion.div
            variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={1}
            className="flex justify-center"
          >
            {/* Blob background — visible decorative shape */}
            <div className="relative flex items-center justify-center">
              {/* Animated morphing blob bg */}
              <motion.div
                animate={{
                  borderRadius: [
                    '60% 40% 30% 70% / 60% 30% 70% 40%',
                    '40% 60% 70% 30% / 40% 70% 30% 60%',
                    '60% 40% 30% 70% / 60% 30% 70% 40%',
                  ],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute"
                style={{
                  width: '340px',
                  height: '340px',
                  background: 'linear-gradient(135deg, #F8C8DC55 0%, #E6E6FA55 50%, #D8BFD855 100%)',
                  filter: 'blur(4px)',
                }}
              />

              {/*
                ★ The anchor div — FloatingAvatar centres itself here.
                Same size as the avatar will render at in the About section.
              */}
              <div
                ref={aboutAnchorRef}
                className="relative z-10"
                style={{ width: '300px', height: '300px' }}
                aria-hidden="true"
              />

              {/* Floating accent badges */}
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -right-4 glass rounded-2xl px-4 py-3 border border-pink-200 shadow-sm"
                style={{ zIndex: 25 }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">💻</span>
                  <div>
                    <p className="text-xs font-body font-semibold text-gray-900">Frontend Dev</p>
                    <p className="text-xs font-body text-gray-600">React & Design</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0], rotate: [0, -3, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -top-4 -left-4 glass rounded-2xl px-4 py-3 border border-lavender-200 shadow-sm"
                style={{ zIndex: 25 }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">✨</span>
                  <div>
                    <p className="text-xs font-body font-semibold text-gray-900">Creative</p>
                    <p className="text-xs font-body text-gray-600">Art & Code</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* ── Right: Content ─────────────────────────────── */}
          <div className="flex flex-col gap-6">
            <motion.h3
              variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={2}
              className="text-3xl md:text-4xl font-heading font-semibold text-gray-800 leading-snug"
            >
              Crafting experiences that are{' '}
              <em className="text-gradient not-italic">beautiful</em> &{' '}
              <em className="text-gradient not-italic">functional</em>
            </motion.h3>

            <motion.div
              variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={3}
              className="flex flex-wrap gap-4"
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-pink-200 bg-pink-50/50 text-sm font-body text-gray-700">
                <span className="text-lg">📍</span> Delhi, India
              </div>
              <a href="mailto:daakshi05@gmail.com" className="flex items-center gap-2 px-4 py-2 rounded-full border border-lavender-200 bg-lavender-50/50 text-sm font-body text-gray-700 hover:bg-lavender-100 transition-colors">
                <span className="text-lg">✉️</span> daakshi05@gmail.com
              </a>
            </motion.div>

            <motion.p
              variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={4}
              className="text-base font-body text-gray-700 leading-relaxed"
            >
              I'm a frontend developer who enjoys transforming ideas into clean, engaging digital
              experiences. I focus on building interfaces that are not only visually refined but
              also intuitive and performance-driven. With a strong foundation in React and modern
              web technologies, I prioritize writing scalable, maintainable code that blends
              structure with creativity.
            </motion.p>

            <motion.p
              variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={5}
              className="text-base font-body text-gray-700 leading-relaxed"
            >
              I approach design with a thoughtful eye, balancing aesthetics with usability to
              create products that feel effortless to interact with.
            </motion.p>

            {/* Quote — large & eye-catching */}
            <motion.blockquote
              variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={6}
              className="relative mt-4 px-8 py-6 rounded-2xl overflow-hidden"
              style={{ background: 'linear-gradient(135deg, rgba(248,200,220,0.15), rgba(216,191,216,0.12), rgba(230,230,250,0.1))' }}
            >
              {/* decorative large open-quote */}
              <span
                className="absolute top-2 left-3 text-6xl font-heading font-bold leading-none select-none pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, #F8C8DC, #D8BFD8)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  opacity: 0.4,
                }}
              >
                "
              </span>
              <p className="relative z-10 text-xl md:text-2xl font-heading italic text-gray-700 leading-relaxed">
                Development isn't just about functionality—it's about creating
                experiences that leave a <span className="text-gradient not-italic font-semibold">lasting impression</span>.
              </p>
              {/* decorative accent line */}
              <div
                className="mt-4 w-16 h-1 rounded-full"
                style={{ background: 'linear-gradient(90deg, #F8C8DC, #D8BFD8)' }}
              />
            </motion.blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
