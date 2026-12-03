
import { motion } from 'framer-motion'

const groups = [
  { title: 'SOC & Detection', items: ['SIEM Fundamentals', 'Splunk', 'Log Analysis', 'Threat Detection', 'IOC Investigation', 'Incident Response', 'Threat Intelligence'] },
  { title: 'Digital Investigation', items: ['Digital-Evidence Analysis', 'Forensic Evidence Handling', 'Evidence Integrity', 'Cybercrime Investigation', 'Technical Reporting'] },
  { title: 'Network & Security', items: ['Network Security', 'Wireshark', 'Nmap', 'Vulnerability Assessment', 'OWASP Top 10', 'CVSS', 'RBAC', 'Zero Trust'] },
  { title: 'Tools & Platforms', items: ['Kali Linux', 'Burp Suite', 'Metasploit', 'OWASP ZAP', 'Nessus', 'Volatility', 'Linux'] },
  { title: 'Programming & Development', items: ['Python', 'Bash / Shell', 'JavaScript', 'TypeScript', 'SQL', 'Flask', 'FastAPI', 'React'] },
]

const certifications = [
  {
    name: 'Foundations of Log Analysis for Cyber Defense',
    org: 'Red Team Leaders',
    date: 'July 15, 2026',
    file: '/certificates/foundations-log-analysis.pdf',
    verify: 'https://courses.redteamleaders.com/completion/e128a8a4ddc01800',
    featured: true,
  },
  {
    name: 'Cyber Job Simulation',
    org: 'Deloitte · Forage',
    date: 'September 18, 2025',
    file: '/certificates/deloitte-cyber-simulation.pdf',
    featured: true,
  },
  {
    name: 'Cybersecurity Job Simulation',
    org: 'Mastercard · New York Jobs CEO Council · Forage',
    date: 'September 19, 2025',
    file: '/certificates/mastercard-cyber-simulation.pdf',
    featured: true,
  },
  {
    name: 'Introduction to Cybersecurity',
    org: 'Cisco Networking Academy',
    date: 'August 28, 2023',
    file: '/certificates/cisco-introduction-cybersecurity.pdf',
  },
  {
    name: 'Cybersecurity for Everyone',
    org: 'University of Maryland · Coursera',
    date: 'September 21, 2023',
    file: '/certificates/cybersecurity-for-everyone.pdf',
    verify: 'https://coursera.org/verify/ABHMEEARJ6QQ',
  },
  {
    name: 'Advanced Cyber Security – Threats and Governance',
    org: 'Great Learning Academy',
    date: 'September 2023',
    file: '/certificates/advanced-cyber-security.pdf',
    verify: 'https://verify.mygreatlearning.com/DWKGIGOZ',
  },
  {
    name: 'Cyber Security for Leadership',
    org: 'Great Learning Academy',
    date: 'September 2023',
    file: '/certificates/cyber-security-leadership.pdf',
    verify: 'https://verify.mygreatlearning.com/ZVDZIPHO',
  },
  {
    name: 'AI Tools and ChatGPT Workshop',
    org: 'be10x',
    date: 'April 12, 2026',
    file: '/certificates/ai-tools-workshop.pdf',
  },
]

function CertificateCard({ cert, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-accent/50 transition-all duration-300"
    >
      <a
        href={cert.file}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${cert.name} certificate`}
        className="flex items-start gap-4"
      >
        <div className="w-2 h-2 mt-1.5 rounded-full bg-accent flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-white text-sm font-semibold group-hover:text-accent transition-colors">
              {cert.name}
            </p>
            {cert.featured && (
              <span className="text-[9px] uppercase tracking-wider text-accent border border-accent/30 rounded-full px-2 py-1">
                Featured
              </span>
            )}
          </div>
          <p className="text-gray-500 text-xs mt-1">{cert.org}</p>
          <p className="text-gray-600 text-[11px] mt-1">{cert.date}</p>
          <p className="text-accent text-[10px] uppercase tracking-wider font-semibold mt-3">
            View Certificate ↗
          </p>
        </div>
      </a>

      {cert.verify && (
        <a
          href={cert.verify}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block ml-6 mt-2 text-gray-400 text-[11px] hover:text-white underline underline-offset-4"
        >
          Verify Credential ↗
        </a>
      )}
    </motion.div>
  )
}

export default function Skills() {
  const featured = certifications.filter(cert => cert.featured)
  const others = certifications.filter(cert => !cert.featured)

  return (
    <section id="skills" className="relative py-24 lg:py-32 bg-darker">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-accent" />
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.3em]">
              Arsenal
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white">
            Skills & Certifications<span className="text-accent">.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          <div className="space-y-7">
            {groups.map((group, index) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
              >
                <h3 className="text-white text-base font-bold mb-3">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map(item => (
                    <span
                      key={item}
                      className="px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-gray-400 border border-white/10 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div>
            <h3 className="text-white text-lg font-bold mb-5">
              Featured Certifications
            </h3>
            <div className="space-y-3">
              {featured.map((cert, index) => (
                <CertificateCard key={cert.name} cert={cert} index={index} />
              ))}
            </div>

            <h3 className="text-white text-lg font-bold mt-10 mb-5">
              All Certifications & Training
            </h3>
            <div className="space-y-3">
              {others.map((cert, index) => (
                <CertificateCard key={cert.name} cert={cert} index={index} />
              ))}
            </div>

            <p className="text-gray-600 text-xs mt-5">
              Select any certificate to view the original document.
              Verification links are provided where available.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
