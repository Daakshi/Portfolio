import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiInstagram, FiHeart, FiMail } from 'react-icons/fi'

const socials = [
  {
    icon: FiGithub,
    href: 'https://github.com/Daakshi',
    label: 'GitHub',
    color: '#F8C8DC',
    id: 'footer-github-link',
  },
  {
    icon: FiLinkedin,
    href: 'https://www.linkedin.com/in/daakshi-nagi-83a527380/',
    label: 'LinkedIn',
    color: '#E6E6FA',
    id: 'footer-linkedin-link',
  },
  {
    icon: FiInstagram,
    href: 'https://instagram.com/daakshi_nagii',
    label: 'Instagram',
    color: '#D8BFD8',
    id: 'footer-instagram-link',
  },
  {
    icon: FiMail,
    href: 'mailto:daakshi05@gmail.com',
    label: 'Email',
    color: '#fce7f3',
    id: 'footer-email-link',
  },
]

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Tech Stack', href: '#techstack' },
]

export default function Footer() {
  const handleScroll = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1025 0%, #1f1535 50%, #1a1025 100%)' }}>
      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: '#F8C8DC' }} />
      <div className="absolute bottom-0 right-1/4 w-48 h-48 rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: '#D8BFD8' }} />

      {/* Top border gradient */}
      <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, #F8C8DC55, #D8BFD855, transparent)' }} />

      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Main footer content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-heading font-bold text-gradient">Daakshi</span>
              <span className="w-2 h-2 rounded-full bg-pink-300" />
            </div>
            <p className="text-sm font-body text-gray-600 leading-relaxed">
              Frontend Developer & Creative Designer who believes that great design is the bridge between art and technology.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3 mt-2">
              {socials.map(social => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  id={social.id}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.92 }}
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 transition-all duration-200"
                  style={{ background: `${social.color}15` }}
                >
                  <social.icon
                    size={16}
                    style={{ color: social.color }}
                  />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-body font-semibold text-white uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={e => handleScroll(e, link.href)}
                    className="text-sm font-body text-gray-600 hover:text-pink-300 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-4 h-px bg-gray-600 group-hover:bg-pink-300 group-hover:w-6 transition-all duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-body font-semibold text-white uppercase tracking-widest">
              Get In Touch
            </h4>
            <p className="text-sm font-body text-gray-600 leading-relaxed">
              Have a project in mind or just want to say hello? I'd love to hear from you!
            </p>
            <motion.a
              href="mailto:daakshi05@gmail.com"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-body font-medium w-fit"
              style={{ background: 'linear-gradient(135deg, #F8C8DC22, #D8BFD822)', border: '1px solid #F8C8DC33', color: '#F8C8DC' }}
              id="footer-contact-btn"
            >
              <FiMail size={14} />
              Say Hello ✨
            </motion.a>

            {/* Status */}
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-body text-gray-700">Available for opportunities</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full mb-6" style={{ background: 'linear-gradient(90deg, transparent, #ffffff10, transparent)' }} />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm font-body text-gray-700 flex items-center gap-1.5">
            Designed & Developed by{' '}
            <span className="text-gradient font-semibold">Daakshi</span>
            {' '}with{' '}
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <FiHeart size={12} style={{ color: '#F8C8DC', display: 'inline' }} />
            </motion.span>
          </p>
          <p className="text-xs font-body text-gray-800">
            © {new Date().getFullYear()} Daakshi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
