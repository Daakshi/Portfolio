import { createContext, useContext, useRef, useState, useEffect } from 'react'

// Shared refs so Hero & About can communicate positions to the floating avatar
const AvatarContext = createContext(null)

export function AvatarProvider({ children }) {
  const heroRef = useRef(null)
  const aboutRef = useRef(null)
  const [positions, setPositions] = useState({ hero: null, about: null })

  const measure = () => {
    if (heroRef.current && aboutRef.current) {
      const h = heroRef.current.getBoundingClientRect()
      const a = aboutRef.current.getBoundingClientRect()
      setPositions({
        hero: { top: h.top + window.scrollY, left: h.left, width: h.width, height: h.height },
        about: { top: a.top + window.scrollY, left: a.left, width: a.width, height: a.height },
      })
    }
  }

  useEffect(() => {
    // Delay to ensure layout is complete
    const t = setTimeout(measure, 200)
    window.addEventListener('resize', measure)
    return () => { clearTimeout(t); window.removeEventListener('resize', measure) }
  }, [])

  return (
    <AvatarContext.Provider value={{ heroRef, aboutRef, positions, measure }}>
      {children}
    </AvatarContext.Provider>
  )
}

export function useAvatar() {
  return useContext(AvatarContext)
}
