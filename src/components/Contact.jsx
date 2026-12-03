
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiGithub,
  FiLinkedin,
  FiCheck,
} from 'react-icons/fi'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [status, setStatus] = useState('idle')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (status === 'sending') return

    setStatus('sending')

    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/sahilbagde6@gmail.com',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim() || 'Portfolio Inquiry',
            message: form.message.trim(),
            _subject: `Portfolio Contact: ${form.subject.trim() || 'New Message'}`,
            _replyto: form.email.trim(),
          }),
        }
      )

      const result = await response.json()

      if (
        response.ok &&
        (result.success === 'true' || result.success === true)
      ) {
        setStatus('success')
        setForm({
          name: '',
          email: '',
          subject: '',
          message: '',
        })
      } else {
        throw new Error(result.message || 'Message could not be sent')
      }
    } catch (error) {
      console.error('Contact form error:', error)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="absolute top-12 left-0 w-20 h-[1px] bg-gradient-to-r from-accent to-transparent opacity-30 pointer-events-none" />
      <div className="absolute bottom-12 right-0 w-16 h-[1px] bg-gradient-to-l from-accent to-transparent opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-accent" />
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.3em]">
              Contact
            </span>
            <div className="w-8 h-[1px] bg-accent" />
          </div>

          <h2 className="text-4xl lg:text-5xl font-black text-white">
            Let's Work Together<span className="text-accent">.</span>
          </h2>

          <p className="text-gray-500 mt-4 max-w-lg mx-auto">
            Have a project in mind or want to discuss cybersecurity?
            Feel free to reach out.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              {[
                {
                  icon: FiMail,
                  label: 'Email',
                  value: 'sahilbagde6@gmail.com',
                  href: 'mailto:sahilbagde6@gmail.com',
                },
                {
                  icon: FiPhone,
                  label: 'Phone',
                  value: '+91 8262068464',
                  href: 'tel:+918262068464',
                },
                {
                  icon: FiMapPin,
                  label: 'Location',
                  value: 'Nagpur, Maharashtra, India',
                  href: 'https://maps.google.com/?q=Nagpur,Maharashtra,India',
                  external: true,
                },
              ].map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
                  className="flex items-center gap-5 group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-accent/40 group-hover:bg-accent/5 transition-all duration-300 flex-shrink-0">
                    <item.icon
                      className="text-gray-400 group-hover:text-accent transition-colors duration-300"
                      size={18}
                    />
                  </div>

                  <div>
                    <span className="text-xs text-gray-600 uppercase tracking-wider">
                      {item.label}
                    </span>
                    <p className="text-white text-sm font-medium group-hover:text-accent transition-colors duration-300 break-all sm:break-normal">
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div className="pt-4">
              <p className="text-xs text-gray-600 uppercase tracking-wider mb-4">
                Find me on
              </p>

              <div className="flex gap-3">
                {[
                  {
                    icon: FiGithub,
                    href: 'https://github.com/sahilbagde6',
                    label: 'GitHub',
                  },
                  {
                    icon: FiLinkedin,
                    href: 'https://www.linkedin.com/in/sahil-bagde-4a1647216/',
                    label: 'LinkedIn',
                  },
                  {
                    icon: FiMail,
                    href: 'mailto:sahilbagde6@gmail.com',
                    label: 'Email',
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.label === 'Email' ? undefined : '_blank'}
                    rel={social.label === 'Email' ? undefined : 'noopener noreferrer'}
                    aria-label={social.label}
                    className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent/40 active:scale-90 transition-all duration-300"
                  >
                    <social.icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs text-gray-600 uppercase tracking-wider mb-2 block">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    autoComplete="name"
                    maxLength={100}
                    required
                    className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-sm text-white placeholder:text-gray-700 focus:border-accent/50 focus:outline-none transition-colors duration-300"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-600 uppercase tracking-wider mb-2 block">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    autoComplete="email"
                    maxLength={254}
                    required
                    className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-sm text-white placeholder:text-gray-700 focus:border-accent/50 focus:outline-none transition-colors duration-300"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-gray-600 uppercase tracking-wider mb-2 block">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  maxLength={150}
                  className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-sm text-white placeholder:text-gray-700 focus:border-accent/50 focus:outline-none transition-colors duration-300"
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 uppercase tracking-wider mb-2 block">
                  Message
                </label>
                <textarea
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  maxLength={5000}
                  required
                  className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-sm text-white placeholder:text-gray-700 focus:border-accent/50 focus:outline-none transition-colors duration-300 resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="group inline-flex items-center gap-2 px-8 py-3.5 bg-accent hover:bg-accent-dark disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold uppercase tracking-wider rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(230,57,70,0.3)] active:scale-95"
              >
                {status === 'sending' ? (
                  'Sending...'
                ) : status === 'success' ? (
                  <>
                    <FiCheck size={14} />
                    Message Sent
                  </>
                ) : (
                  <>
                    Send Message
                    <FiSend
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                      size={14}
                    />
                  </>
                )}
              </button>

              <p className="text-xs text-gray-500">
                Your message and contact details are sent through FormSubmit to deliver your inquiry. Please don’t include sensitive personal or security information.
              </p>

              {status === 'success' && (
                <p role="status" className="text-green-400 text-sm">
                  Your message has been sent successfully!
                </p>
              )}

              {status === 'error' && (
                <p role="alert" className="text-red-400 text-sm">
                  Message could not be sent. Please try again or email directly.
                </p>
              )}

            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
