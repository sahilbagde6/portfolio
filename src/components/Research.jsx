
import { motion } from 'framer-motion'

export default function Research() {
  return (
    <section id="research" className="relative py-24 lg:py-32 bg-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-accent" />
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.3em]">
              Research Achievement
            </span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-black text-white">
            Research & Publications<span className="text-accent">.</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl">
            Peer-reviewed research publication in cybersecurity and
            AI-augmented threat intelligence.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-2 gap-8 items-start"
        >
          {/* Publication certificate - always visible */}
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] p-3">
            <img
              src="/certificates/securexon-publication.webp"
              alt="Certificate of Publication for SecureXon research paper authored by Sahil Bagde"
              className="w-full h-auto rounded-lg"
              loading="lazy"
            />
            <p className="text-center text-gray-500 text-xs mt-3">
              Official Certificate of Publication
            </p>
          </div>

          {/* Publication details */}
          <div className="space-y-6">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider">
                Published Research Paper · 2026
              </span>

              <h3 className="text-white text-2xl lg:text-3xl font-bold mt-5 leading-snug">
                SecureXon: Design, Architecture, and Evaluation Methodology
                for an AI-Augmented Web Reconnaissance and Cybersecurity
                Threat-Intelligence Platform
              </h3>

              <p className="text-accent font-semibold mt-4">
                Author: Sahil Bagde
              </p>

              <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                International Journal of Creative and Open Research in
                Engineering and Management (IJCOPE)
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                ['Volume', '02'],
                ['Issue', '09'],
                ['Publication Date', 'September 2026'],
                ['ISSN', '3108-1754'],
                ['Certificate ID', 'IJCOPE/26/09/004'],
                ['Impact Factor', '3.5'],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="p-4 rounded-xl bg-white/[0.03] border border-white/10"
                >
                  <p className="text-gray-500 text-xs uppercase tracking-wider">
                    {label}
                  </p>
                  <p className="text-white text-sm font-semibold mt-2 break-words">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl border border-accent/20 bg-accent/5">
              <p className="text-gray-400 text-xs uppercase tracking-wider">
                Digital Object Identifier (DOI)
              </p>
              <a
                href="https://doi.org/10.55041/ijcope.v2i9.004"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent font-semibold mt-2 inline-block break-all hover:underline"
              >
                10.55041/ijcope.v2i9.004 ↗
              </a>
            </div>

            <p className="text-green-400 text-sm font-medium">
              ✓ Peer-Reviewed Publication
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
