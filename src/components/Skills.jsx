import { motion } from 'framer-motion'

const groups = [
  { title: 'SOC & Detection', items: ['SIEM Fundamentals', 'Splunk', 'Log Analysis', 'Threat Detection', 'IOC Investigation', 'Incident Response', 'Threat Intelligence'] },
  { title: 'Digital Investigation', items: ['Digital-Evidence Analysis', 'Forensic Evidence Handling', 'Evidence Integrity', 'Cybercrime Investigation', 'Technical Reporting'] },
  { title: 'Network & Security', items: ['Network Security', 'Wireshark', 'Nmap', 'Vulnerability Assessment', 'OWASP Top 10', 'CVSS', 'RBAC', 'Zero Trust'] },
  { title: 'Tools & Platforms', items: ['Kali Linux', 'Burp Suite', 'Metasploit', 'OWASP ZAP', 'Nessus', 'Volatility', 'Linux'] },
  { title: 'Programming & Development', items: ['Python', 'Bash / Shell', 'JavaScript', 'TypeScript', 'SQL', 'Flask', 'FastAPI', 'React'] },
]

const certifications = [
  { name: 'Introduction to Cybersecurity', org: 'Cisco Networking Academy' },
  { name: 'Cybersecurity Job Simulation', org: 'Cisco Networking Academy' },
  { name: 'Cybersecurity Job Simulation', org: 'Forage' },
  { name: 'Cyber Job Simulation', org: 'Google' },
  { name: 'Cyber Security Job Simulation', org: 'Deloitte' },
  { name: 'Cybersecurity for Everyone', org: 'University of Maryland · Coursera' },
  { name: 'Advanced Cyber Security: Threats and Governance', org: '' },
  { name: 'Cyber Security for Leadership', org: 'Great Learning Academy' },
]

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 lg:py-32 bg-darker">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16">
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-px bg-accent" /><span className="text-accent text-xs font-semibold uppercase tracking-[0.3em]">Arsenal</span></div>
          <h2 className="text-4xl lg:text-5xl font-black text-white">Skills & Certifications<span className="text-accent">.</span></h2>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-7">
            {groups.map((group, index) => <motion.div key={group.title} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.07 }}>
              <h3 className="text-white text-base font-bold mb-3">{group.title}</h3>
              <div className="flex flex-wrap gap-2">{group.items.map(item => <span key={item} className="px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-gray-400 border border-white/10 rounded-full">{item}</span>)}</div>
            </motion.div>)}
          </div>
          <div>
            <h3 className="text-white text-lg font-bold mb-6">Certifications & Training</h3>
            <div className="space-y-3">
              {certifications.map((cert, index) => <motion.div key={`${cert.name}-${cert.org}`} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.05 }} className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-accent flex-shrink-0" />
                <div><p className="text-white text-sm font-semibold">{cert.name}</p>{cert.org && <p className="text-gray-500 text-xs mt-1">{cert.org}</p>}</div>
              </motion.div>)}
            </div>
            <p className="text-gray-600 text-xs mt-4">Certification years were not listed in the supplied resume, so they have been omitted rather than guessed.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
