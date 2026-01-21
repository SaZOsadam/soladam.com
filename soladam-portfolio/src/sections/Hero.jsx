import React, { useState, useEffect } from 'react'
import Button from '../components/Button'
import { Code, Cpu, Sparkles, Github, Linkedin, Mail, ArrowDown } from 'lucide-react'
import { motion } from 'framer-motion'

const Hero = () => {
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const fullText = "Sarah Oladiran"
  
  useEffect(() => {
    const typeSpeed = isDeleting ? 50 : 100
    const pauseTime = isDeleting ? 500 : 2000
    
    if (!isDeleting && displayText === fullText) {
      setTimeout(() => setIsDeleting(true), pauseTime)
      return
    }
    
    if (isDeleting && displayText === '') {
      setTimeout(() => setIsDeleting(false), pauseTime)
      return
    }
    
    const timeout = setTimeout(() => {
      setDisplayText(prev => 
        isDeleting 
          ? prev.slice(0, -1)
          : fullText.slice(0, prev.length + 1)
      )
    }, typeSpeed)
    
    return () => clearTimeout(timeout)
  }, [displayText, isDeleting])
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  const skillCards = [
    {
      icon: Code,
      title: "Web Development",
      description: "React, Node.js, Tailwind",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Cpu,
      title: "Hardware Tinkering",
      description: "Raspberry Pi, Electronics",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Sparkles,
      title: "AI/ML Learning",
      description: "Robotics, Automation",
      color: "from-amber-500 to-orange-500"
    }
  ]

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 gradient-bg">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl animate-float" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-accent-500 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-primary-400 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '4s' }} />
        </div>
      </div>

      <div className="relative z-10 container-custom section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="inline-block">
              <span className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-sm font-semibold text-primary-600 shadow-soft">
                👋 Welcome to my portfolio
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight"
            >
              Hi, I'm{' '}
              <span className="text-gradient animate-gradient">
                {displayText}
                <span className="animate-pulse">|</span>
              </span>
            </motion.h1>
            
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-neutral-700 font-medium"
            >
              Web Developer • Raspberry Pi Enthusiast • AI/ML Learner
            </motion.p>
            
            <motion.p
              variants={itemVariants}
              className="text-lg text-neutral-600 max-w-xl leading-relaxed"
            >
              I build, debug, and explore technology through creativity, curiosity, and self-discovery. From web applications to hardware projects, I love turning ideas into reality.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
              <Button href="#projects" variant="primary">
                See My Work
              </Button>
              <Button href="#contact" variant="secondary">
                Get In Touch
              </Button>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-4 pt-4">
              <span className="text-sm text-neutral-600">Connect with me:</span>
              <div className="flex gap-3">
                <motion.a
                  href="https://github.com/SaZOsadam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white rounded-lg shadow-soft hover:shadow-colored transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Github size={20} className="text-neutral-700" />
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/in/sarah-oladiran-32b230256"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white rounded-lg shadow-soft hover:shadow-colored transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Linkedin size={20} className="text-neutral-700" />
                </motion.a>
                <motion.a
                  href="mailto:contact@osadam.com"
                  className="p-2 bg-white rounded-lg shadow-soft hover:shadow-colored transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Mail size={20} className="text-neutral-700" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Skill Cards */}
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="relative"
          >
            <div className="relative z-10 space-y-6">
              {skillCards.map((skill, index) => (
                <motion.div
                  key={skill.title}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.2, duration: 0.6 }}
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="glass p-6 rounded-2xl shadow-soft cursor-pointer group"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-4 rounded-xl bg-gradient-to-br ${skill.color} shadow-lg group-hover:shadow-xl transition-shadow`}>
                      <skill.icon className="text-white" size={32} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-neutral-900 mb-1">{skill.title}</h3>
                      <p className="text-sm text-neutral-600">{skill.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-gradient-to-br from-primary-500 to-accent-500 opacity-20 rounded-full blur-3xl" />
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-gradient-to-br from-accent-500 to-primary-500 opacity-20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <a href="#about" className="flex flex-col items-center gap-2 text-neutral-600 hover:text-primary-600 transition-colors">
          <span className="text-sm font-medium">Scroll to explore</span>
          <ArrowDown size={20} />
        </a>
      </motion.div>
    </section>
  )
}

export default Hero
