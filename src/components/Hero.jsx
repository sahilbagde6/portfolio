import { motion } from 'framer-motion'
import { FiArrowDownRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />
      <div className="absolute top-32 left-8 w-2 h-2 rounded-full bg-accent opacity-60" />
      <div className="absolute bottom-32 left-24 w-1.5 h-1.5 rounded-full bg-accent opacity-50" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-4 items-center min-h-screen pt-24 pb-16">
          <div className="flex flex-col justify-center space-y-6 sm:space-y-8 order-2 lg:order-1">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Open to Entry-Level Opportunities</span>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="space-y-2">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight">
                <span className="text-white">SAHIL</span><br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">BAGDE</span><span className="text-accent">.</span>
              </h1>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-[1px] bg-accent flex-shrink-0" />
                <span className="text-accent text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em]">
                  SOC Analyst L1 | Cybersecurity Analyst | Incident Response
                </span>
              </div>
            </motion.div>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="text-gray-400 text-base lg:text-lg leading-relaxed max-w-lg">
              Final-year Computer Science student with hands-on exposure to security operations, cybercrime investigation, digital-evidence analysis, IOC investigation, threat detection, and incident documentation.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="flex flex-wrap items-center gap-4">
              <a href="#projects" className="group inline-flex items-center gap-2 px-7 py-3.5 bg-accent hover:bg-accent-dark text-white text-sm font-semibold uppercase tracking-wider rounded-full transition-all">
                View Projects <FiArrowDownRight className="group-hover:rotate-45 transition-transform" />
              </a>
              <a href="https://github.com/sahilbagde6" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/20 text-white text-sm font-semibold uppercase tracking-wider rounded-full hover:border-accent hover:text-accent transition-all">
                <FiGithub /> GitHub
              </a>
            </motion.div>
            <div className="flex items-center gap-4 pt-2">
              {[
                { icon: FiGithub, href: 'https://github.com/sahilbagde6', label: 'GitHub' },
                { icon: FiLinkedin, href: 'https://www.linkedin.com/in/sahil-bagde-4a1647216', label: 'LinkedIn' },
                { icon: FiMail, href: 'mailto:sahilbagde6@gmail.com', label: 'Email' },
              ].map(s => (
                <a key={s.label} href={s.href} target={s.label === 'Email' ? undefined : '_blank'} rel="noopener noreferrer" aria-label={s.label} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:text-accent hover:border-accent transition-all">
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative flex items-center justify-center order-1 lg:order-2">
            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto">
              <div className="relative overflow-hidden rounded-2xl aspect-[3/4] border border-white/10">
                <img src="/hero-image.png" alt="Sahil Bagde in a formal suit" className="w-full h-full object-cover object-top" loading="eager" fetchPriority="high" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-3">
                  <div className="text-2xl font-black text-accent">SOC</div>
                  <div className="text-[10px] text-gray-300 uppercase tracking-wider">Security Operations</div>
                </div>
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-xl border border-white/10 rounded-lg px-3 py-2">
                  <div className="text-[10px] text-gray-200 uppercase tracking-wider">Nagpur, India</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
