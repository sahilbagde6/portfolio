import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub, FiArrowUpRight } from 'react-icons/fi'

const projects = [
  {
    title: 'PurpleOps Arena',
    description: 'An attack-simulation and SOC-training platform with AI-assisted threat analysis, detection logging, attack timelines and defense-event monitoring.',
    tags: ['Python', 'JavaScript', 'Linux', 'AI-assisted Analysis', 'SOC Training'],
    github: 'https://github.com/sahilbagde6/PurpleOps-Arena',
    featured: true,
    date: 'Mar 2026 – Present',
  },
  {
    title: 'CYBER-SCAN',
    description: 'A modular web-security reconnaissance toolkit for TCP port scanning, HTTP security-header checks, DNS, technology fingerprinting, subdomain discovery and directory discovery. Includes security safeguards and JSON/PDF reporting.',
    tags: ['Python', 'Flask', 'SQLite', 'REST API', 'Web Security'],
    github: 'https://github.com/sahilbagde6/CYBER-SCAN',
    featured: true,
    date: '2025 – Present',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div><div className="flex items-center gap-3 mb-4"><div className="w-8 h-px bg-accent" /><span className="text-accent text-xs font-semibold uppercase tracking-[0.3em]">Portfolio</span></div><h2 className="text-4xl lg:text-5xl font-black text-white">Featured Projects<span className="text-accent">.</span></h2></div>
          <a href="https://github.com/sahilbagde6" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-accent transition-colors group self-start lg:self-auto">View All on GitHub <FiArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" /></a>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-6">
          {projects.map((project, index) => <motion.a key={project.title} href={project.github} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.15 }} whileTap={{ scale: 0.98 }} className="group relative p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-accent/30 transition-all overflow-hidden block">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex items-start justify-between mb-4"><span className="text-xs text-gray-500 uppercase tracking-wider">{project.date}</span><div className="flex items-center gap-2"><FiGithub className="text-gray-500 group-hover:text-accent" size={16} /><FiExternalLink className="text-gray-500 group-hover:text-accent" size={14} /></div></div>
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors">{project.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-5">{project.tags.map(tag => <span key={tag} className="px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-gray-400 border border-white/10 rounded-full">{tag}</span>)}</div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500 group-hover:text-accent pt-2 border-t border-white/5"><FiGithub size={13} /><span>View on GitHub</span><FiArrowUpRight size={12} className="ml-auto" /></div>
          </motion.a>)}
        </div>
      </div>
    </section>
  )
}
