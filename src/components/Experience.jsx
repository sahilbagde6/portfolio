
import { motion } from 'framer-motion'

const timeline = [
  {
    period: 'Sep 2026 - Present',
    title: 'Cybersecurity Intern',
    org: 'Nagpur Police Department | Cyber Cell',
    description:
      'Working with the Cyber Cell in support of cybercrime investigations through digital-evidence analysis, incident documentation, and structured technical reporting. Assisting with the analysis of phishing, social-engineering, and online-fraud patterns, while gaining practical exposure to evidence handling, chain of custody, and law-enforcement cybercrime response procedures.',
    type: 'work',
  },
  {
    period: 'Aug 2026 | 1-Month Internship | Virtual',
    title: 'Cyber Security Intern',
    org: 'ShadowFox',
    description:
      'Completed a one-month cybersecurity internship involving network reconnaissance and port-scanning exercises using Nmap. Practiced directory enumeration and Wireshark-based network traffic analysis in controlled security labs.',
    type: 'work',
  },
  {
    period: 'Jun 2026 - Jul 2026',
    title: 'Cybersecurity Intern',
    org: 'Amroha Police Department | Cyber Cell',
    description:
      'Supported cybercrime investigations through digital-evidence analysis, IOC extraction, and attack-pattern correlation. Built CyberIntel, a forensic-intelligence platform with JWT-based RBAC, SHA-256 evidence hashing, entity extraction, and automated PDF case reports.',
    type: 'work',
  },
  {
    period: 'Mar 2026 - Present',
    title: 'PurpleOps Arena',
    org: 'Personal Project',
    description:
      'Building an attack-simulation and SOC-training platform with AI-assisted threat analysis, detection logging, attack timelines, and defense-event monitoring.',
    type: 'project',
  },
  {
    period: '2024 - 2027',
    title: 'B.Tech | Computer Science & Engineering',
    org: 'Guru Nanak Institute of Engineering & Technology, Nagpur',
    description:
      'Pursuing B.Tech in Computer Science and Engineering | 80.00%.',
    type: 'education',
  },
  {
    period: '2022 - 2024',
    title: 'Diploma | Computer Science',
    org: 'Nagpur Institute of Technology, Nagpur',
    description:
      'Completed Diploma in Computer Science | 70.00%.',
    type: 'education',
  },
]

const typeColors = {
  work: 'bg-accent',
  project: 'bg-blue-500',
  education: 'bg-purple-500',
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 lg:py-32 bg-darker">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section heading */}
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
              Journey
            </span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-black text-white">
            Experience & Education
            <span className="text-accent">.</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={`${item.title}-${item.org}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`relative flex flex-col lg:flex-row gap-4 lg:gap-8 ${
                  index % 2 === 0
                    ? 'lg:flex-row'
                    : 'lg:flex-row-reverse'
                }`}
              >
                {/* Timeline marker */}
                <div className="absolute left-4 lg:left-1/2 -translate-x-1/2 top-6 z-10">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      typeColors[item.type]
                    } ring-4 ring-darker`}
                  />
                </div>

                {/* Timeline content */}
                <div
                  className={`flex-1 ml-12 lg:ml-0 ${
                    index % 2 === 0
                      ? 'lg:pr-12 lg:text-right'
                      : 'lg:pl-12'
                  }`}
                >
                  <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all">
                    <span className="text-xs text-accent font-medium uppercase tracking-wider">
                      {item.period}
                    </span>

                    <h3 className="text-white text-lg font-bold mt-2">
                      {item.title}
                    </h3>

                    <p className="text-gray-500 text-sm mt-1">
                      {item.org}
                    </p>

                    <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="hidden lg:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
