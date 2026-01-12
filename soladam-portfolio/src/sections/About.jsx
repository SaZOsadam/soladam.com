import React from 'react'
import Card from '../components/Card'
import { Award, Lightbulb, Target, Download } from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '../components/Button'

const About = () => {
  const stats = [
    { icon: Award, label: '7+ Years', description: 'Learning & Building' },
    { icon: Lightbulb, label: '4+ Fields', description: 'Explored' },
    { icon: Target, label: 'Multiple', description: 'Projects Completed' },
  ]

  return (
    <section id="about" className="section-padding bg-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-50" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-gradient">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-accent-600 mx-auto rounded-full"></div>
          <p className="mt-4 text-lg text-neutral-600 max-w-2xl mx-auto">
            From Lagos to the world, building technology with purpose and passion
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Side - Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-accent-500 rounded-3xl opacity-20 blur-2xl" />
                <div className="relative glass rounded-3xl p-8 shadow-colored-lg">
                  <div className="w-full aspect-square bg-gradient-to-br from-primary-100 to-accent-100 rounded-2xl overflow-hidden">
                    <img 
                      src="/profile.jpg" 
                      alt="Sarah Oladiran" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              
              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 -right-4 glass px-6 py-3 rounded-2xl shadow-colored"
              >
                <p className="text-sm font-semibold text-primary-600">Based in Lagos 🇳🇬</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Story */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-lg text-neutral-700 leading-relaxed">
              I'm a <span className="font-semibold text-gradient-accent">Frontend Developer</span> and <span className="font-semibold text-gradient-accent">Web Designer</span> based in Lagos, Nigeria. I specialize in building clean, responsive, and user-friendly web interfaces using <span className="font-semibold text-primary-600">React</span>, <span className="font-semibold text-primary-600">JavaScript</span>, and <span className="font-semibold text-primary-600">Tailwind CSS</span>.
            </p>
            
            <p className="text-lg text-neutral-700 leading-relaxed">
              My work focuses on translating ideas and designs into functional, accessible web experiences. I enjoy creating well-structured components, improving UI consistency, and ensuring performance across devices.
            </p>
            
            <p className="text-lg text-neutral-700 leading-relaxed">
              I'm interested in working on modern web applications and exploring how AI-powered features and automation can enhance user experiences.
            </p>
            
            <div className="glass p-6 rounded-2xl border-l-4 border-primary-600">
              <p className="text-lg text-neutral-800 italic font-medium">
                "I build things, break them, fix them—and document the journey."
              </p>
            </div>

            <div className="pt-4">
              <a href="/Sarah_Oladiran_Resume.html" target="_blank" rel="noopener noreferrer">
                <Button variant="secondary" className="group">
                  <Download size={20} className="inline mr-2 group-hover:animate-bounce" />
                  Download Resume
                </Button>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <Card key={index} delay={index * 0.1} className="text-center group">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <stat.icon className="mx-auto text-primary-600 mb-4 group-hover:text-accent-600 transition-colors" size={48} />
              </motion.div>
              <h3 className="text-3xl font-bold text-neutral-900 mb-2">{stat.label}</h3>
              <p className="text-neutral-600">{stat.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
