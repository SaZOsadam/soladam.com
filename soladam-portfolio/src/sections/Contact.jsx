import React, { useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import { Mail, Linkedin, Github, Instagram, MessageCircle, Send, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    console.log('Form submitted:', formData)
    setIsSubmitting(false)
    setIsSuccess(true)
    setFormData({ name: '', email: '', message: '' })
    
    setTimeout(() => setIsSuccess(false), 3000)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'soladiran25@gmil.com',
      href: 'mailto:soladiran25@gmil.com',
      color: 'text-red-500',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Sarah Oladiran',
      href: 'https://www.linkedin.com/in/sarah-oladiran-32b230256',
      color: 'text-blue-600',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: '@SaZOsadam',
      href: 'https://github.com/SaZOsadam',
      color: 'text-gray-800',
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@osadam_25',
      href: 'https://www.instagram.com/osadam_25/',
      color: 'text-pink-600',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp Business',
      value: '+234 8084077486',
      href: 'https://wa.me/2348084077486',
      color: 'text-green-600',
    },
  ]

  return (
    <section id="contact" className="section-padding bg-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-50" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-gradient">
            Let's Connect
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-accent-600 mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Have a project in mind or just want to chat? I'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-neutral-900 mb-6">
              Get in Touch
            </h3>
            {contactMethods.map((method, index) => (
              <motion.a
                key={index}
                href={method.href}
                className="block"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 10 }}
              >
                <Card hover={false} className="flex items-center space-x-4 group">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 group-hover:shadow-colored transition-shadow">
                    <method.icon className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors">{method.label}</h4>
                    <p className="text-neutral-600 text-sm">{method.value}</p>
                  </div>
                </Card>
              </motion.a>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <h3 className="text-2xl font-bold text-neutral-900 mb-6">
                Send a Message
              </h3>
              
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-4 bg-success/10 border border-success/20 rounded-xl flex items-center gap-2 text-success"
                >
                  <CheckCircle2 size={20} />
                  <span className="font-medium">Message sent successfully!</span>
                </motion.div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all resize-none"
                    placeholder="Your message..."
                  ></textarea>
                </div>

                <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Send size={18} />
                      </motion.div>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Send size={18} />
                      Send Message
                    </span>
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
