import React from 'react'
import { Github, Linkedin, Instagram, Mail, Heart } from 'lucide-react'
import { motion } from 'framer-motion'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Github, href: 'https://github.com/SaZOsadam', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/sarah-oladiran-32b230256', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/osadam_25/', label: 'Instagram' },
    { icon: Mail, href: 'mailto:contact@osadam.com', label: 'Email' },
  ]

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="bg-gradient-to-br from-neutral-900 to-neutral-800 text-white py-16 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl opacity-5" />
      
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-heading font-bold text-gradient mb-4">
              soladam
            </h3>
            <p className="text-neutral-400 italic text-lg mb-4">
              "I build, break, fix, and learn."
            </p>
            <p className="text-neutral-500 text-sm">
              Building technology with purpose and passion from Lagos, Nigeria.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="text-neutral-400 hover:text-primary-400 transition-colors duration-300 inline-block"
                  whileHover={{ x: 5 }}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-6 text-white">Connect</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-3 bg-neutral-800 rounded-xl text-neutral-400 hover:text-white hover:bg-gradient-to-br hover:from-primary-600 hover:to-accent-600 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="border-t border-neutral-800 pt-8 text-center"
        >
          <p className="text-neutral-400 flex items-center justify-center gap-2">
            &copy; {currentYear} Sarah Oladiran. Made with <Heart size={16} className="text-error fill-error animate-pulse" /> in Lagos
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
