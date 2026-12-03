import { motion } from 'framer-motion'
import { FiShield, FiCode, FiServer, FiFileText } from 'react-icons/fi'

const highlights = [
  { icon: FiShield, label: 'SOC & Detection', desc: 'SIEM fundamentals, log analysis & threat detection' },
  { icon: FiCode, label: 'Development', desc: 'Python, JavaScript, TypeScript & SQL' },
  { icon: FiServer, label: 'Network Analysis', desc: 'Wireshark, Nmap & network security' },
  { icon: FiFileText, label: 'Digital Investigation', desc: 'Evidence handling, IOC analysis & reporting' },
]

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-0 w-24 h-px bg-gradient-to-r from-accent to-transparent opacity-30" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16">
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-px bg-accent" /><span className="text-accent text-xs font-semibold uppercase tracking-[0.3em]">About</span></div>
          <h2 className="text-4xl lg:text-5xl font-black text-white">Know Who I Am<span className="text-accent">.</span></h2>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="space-y-6">
            <p className="text-gray-400 text-lg leading-relaxed">I'm <span className="text-white font-semibold">Sahil Bagde</span>, a final-year B.Tech Computer Science and Engineering student at Guru Nanak Institute of Engineering & Technology, Nagpur.</p>
            <p className="text-gray-500 leading-relaxed">I have hands-on exposure to security operations, cybercrime investigation, digital-evidence analysis, IOC investigation, threat detection and incident documentation through cybersecurity internships and practical projects.</p>
            <p className="text-gray-500 leading-relaxed">My interests include SOC operations, incident response, network analysis and digital forensics. I have built CYBER-SCAN and PurpleOps Arena, and I am seeking an entry-level SOC Analyst L1, Cybersecurity Analyst or Incident Response opportunity.</p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                ['Location', 'Nagpur, Maharashtra'],
                ['Education', 'B.Tech CSE · 2024–2027'],
                ['Email', 'sahilbagde6@gmail.com'],
                ['Career Focus', 'SOC L1 & Incident Response'],
              ].map(([label, value]) => <div key={label} className="space-y-1"><span className="text-xs text-gray-600 uppercase tracking-wider">{label}</span><p className="text-white text-sm font-medium">{value}</p></div>)}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} className="group p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-accent/30 transition-all">
              <item.icon className="text-accent text-xl mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-white text-sm font-bold mb-1">{item.label}</h3><p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
            </motion.div>)}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
