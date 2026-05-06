import { useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Loader({ onComplete }) {
  useEffect(() => {
    // Automatically trigger onComplete after ~2.8 seconds to allow exit animation
    const timer = setTimeout(() => {
      onComplete()
    }, 2800)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
      style={{
        // Soft gradient background: white -> baby pink -> lavender
        background: 'linear-gradient(135deg, #FFFFFF 0%, #FFF0F5 50%, #F8F8FF 100%)',
      }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      {/* Decorative dreamy blobs */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.5, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute top-[10%] left-[20%] w-96 h-96 bg-pink-100 rounded-full blur-3xl pointer-events-none mix-blend-multiply"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ delay: 0.5, duration: 2, ease: "easeOut" }}
        className="absolute bottom-[10%] right-[20%] w-[30rem] h-[30rem] bg-lavender-100 rounded-full blur-3xl pointer-events-none mix-blend-multiply"
      />

      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-lg px-6">
        
        {/* Brush Stroke & Name */}
        <div className="relative w-full h-24 flex items-center justify-center mb-4">
          
          {/* The Brush Stroke */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 rounded-[40px] blur-[3px]"
            style={{
              background: 'linear-gradient(90deg, #F8C8DC 0%, #E6E6FA 100%)',
              transformOrigin: 'left center',
              boxShadow: '0 0 30px 5px rgba(248, 200, 220, 0.5)'
            }}
          />

          {/* Optional: subtle animated glow pulse on the brush stroke */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0.3] }}
            transition={{ delay: 1.5, duration: 1.5, repeat: Infinity, repeatType: 'reverse', ease: "easeInOut" }}
            className="absolute inset-0 rounded-[40px] blur-[8px]"
            style={{
              background: 'linear-gradient(90deg, #F8C8DC 0%, #E6E6FA 100%)',
            }}
          />
          
          {/* Main Name Reveal */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
            className="relative text-5xl sm:text-6xl font-heading font-bold text-gray-800 tracking-wide z-10"
            style={{ textShadow: '0 2px 10px rgba(255,255,255,0.6)' }}
          >
            Daakshi
          </motion.h1>
        </div>

        {/* Subtitle Reveal */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8, ease: "easeOut" }}
          className="text-lg sm:text-xl font-body text-gray-800 italic tracking-wide text-center"
        >
          Creating beauty through code...
        </motion.p>

      </div>
    </motion.div>
  )
}
