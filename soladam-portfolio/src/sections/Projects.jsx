import React, { useState, useEffect } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import { ExternalLink, Github, X, TrendingUp, Users, Clock } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    
    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [selectedProject])

  const projects = [
    {
      id: 1,
      title: 'Joruthe LLC',
      description: 'Digital handyman platform with chatbot and customer interaction system',
      tech: ['React', 'Node.js', 'Chatbot', 'Full-stack'],
      image: '🏠',
      gradient: 'from-blue-500 to-cyan-500',
      metrics: { users: '500+', growth: '40%', timeline: '3 months' },
      details: 'Built and hosted a complete website showcasing workspace and team operations with integrated customer support chatbot.',
      problem: 'Local handyman business needed online presence and customer engagement',
      solution: 'Full-featured platform with automated customer interaction',
      liveUrl: 'https://joruthe.com/',
      githubUrl: 'https://github.com/SaZOsadam/joruthellc',
    },
    {
      id: 2,
      title: 'I Am The Boss Lady',
      description: 'Personalized skincare consultation platform for healthy, glowing skin',
      tech: ['React', 'Booking System', 'Consultation', 'Skincare'],
      image: '✨',
      gradient: 'from-purple-500 to-pink-500',
      metrics: { users: '500+', growth: '60%', timeline: '4 months' },
      details: 'Professional skincare consultation platform offering personalized guidance to help clients achieve healthy, glowing skin. Features online booking, consultation scheduling, and expert skincare advice tailored to individual skin types and concerns.',
      problem: 'People struggle to find personalized skincare guidance that works for their unique skin needs',
      solution: 'Professional consultation platform with expert guidance and personalized skincare recommendations',
      liveUrl: 'https://www.iamthebosslady.com/',
      githubUrl: 'https://github.com/SaZOsadam',
    },
    {
      id: 3,
      title: 'Community Learning Hub',
      description: 'Grow Together in the Knowledge Galaxy - A collaborative universe where learners connect',
      tech: ['React', 'Tailwind CSS', 'Educational Tech', 'Community'],
      image: '🌌',
      gradient: 'from-amber-500 to-orange-500',
      metrics: { users: '200+', growth: '35%', timeline: '2 months' },
      details: 'A collaborative universe where every learner connects, shares, and grows. Community Learning Hub brings together students, educators, and lifelong learners in a dynamic knowledge-sharing ecosystem.',
      problem: 'Learners often study in isolation without access to collaborative resources and peer support',
      solution: 'Interactive platform fostering community-driven learning with shared resources and collaborative growth',
      liveUrl: 'https://infolearninghub.com/',
      githubUrl: 'https://github.com/SaZOsadam/community-learning-hub',
    },
    {
      id: 4,
      title: 'Osadam Tech',
      description: 'Personal tech portfolio and blog platform',
      tech: ['React', 'Modern UI', 'Portfolio', 'Blog'],
      image: '💻',
      gradient: 'from-emerald-500 to-teal-500',
      metrics: { users: '300+', growth: '25%', timeline: '2 months' },
      details: 'Personal tech portfolio showcasing projects, skills, and technical blog posts about development and technology.',
      problem: 'Need for professional online presence and knowledge sharing',
      solution: 'Modern portfolio with integrated blog and project showcase',
      liveUrl: 'https://osadam.tech/',
      githubUrl: 'https://github.com/SaZOsadam/OsadamTecH',
    },
    {
      id: 5,
      title: 'Osadam Portfolio',
      description: 'Professional portfolio website with modern design',
      tech: ['React', 'Tailwind CSS', 'Responsive Design'],
      image: '🎨',
      gradient: 'from-rose-500 to-pink-500',
      metrics: { users: '150+', growth: '30%', timeline: '1 month' },
      details: 'Professional portfolio website showcasing web development skills, projects, and professional journey.',
      problem: 'Need for modern portfolio to showcase skills and attract opportunities',
      solution: 'Clean, responsive portfolio with project showcase and contact features',
      liveUrl: 'https://osadam.com/',
      githubUrl: 'https://github.com/SaZOsadam/osadamcom',
    },
    {
      id: 6,
      title: 'Instagram Clone',
      description: 'Social media clone with modern features',
      tech: ['React', 'Firebase', 'Social Media', 'Real-time'],
      image: '📱',
      gradient: 'from-indigo-500 to-purple-500',
      metrics: { users: '100+', growth: '45%', timeline: '3 months' },
      details: 'Instagram-inspired social media application with photo sharing, real-time updates, and user interactions.',
      problem: 'Learning full-stack development with real-time features',
      solution: 'Complete social media clone with authentication and real-time database',
      liveUrl: null,
      githubUrl: 'https://github.com/SaZOsadam/instagram-clone',
    },
  ]

  return (
    <section id="projects" className="section-padding bg-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-50" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-gradient">
            Selected Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-accent-600 mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            A showcase of my work across web development, hardware, and design
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={project.id} delay={index * 0.1} className="flex flex-col group">
              {/* Project Image/Icon */}
              <div className="relative mb-6 overflow-hidden rounded-xl">
                <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative`}>
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="text-7xl"
                  >
                    {project.image}
                  </motion.div>
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors">
                {project.title}
              </h3>
              <p className="text-neutral-600 mb-4 flex-grow text-sm leading-relaxed">
                {project.description}
              </p>
              
              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.slice(0, 3).map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-lg text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
                {project.tech.length > 3 && (
                  <span className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-lg text-xs font-medium">
                    +{project.tech.length - 3}
                  </span>
                )}
              </div>
              
              <Button
                variant="secondary"
                onClick={() => setSelectedProject(project)}
                className="w-full"
              >
                View Case Study
              </Button>
            </Card>
          ))}
        </div>

        {/* Project Detail Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className={`relative h-40 bg-gradient-to-br ${selectedProject.gradient} rounded-t-2xl flex items-center justify-center`}>
                  <div className="text-6xl">{selectedProject.image}</div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-3 right-3 p-2 bg-white/30 backdrop-blur-sm rounded-full hover:bg-white/50 transition-colors"
                  >
                    <X className="text-white" size={20} />
                  </button>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-heading font-bold text-neutral-900 mb-3">
                    {selectedProject.title}
                  </h3>
                  
                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    <div className="glass p-3 rounded-lg text-center">
                      <Users className="mx-auto text-primary-600 mb-1" size={18} />
                      <p className="text-lg font-bold text-neutral-900">{selectedProject.metrics.users}</p>
                      <p className="text-xs text-neutral-600">Users</p>
                    </div>
                    <div className="glass p-3 rounded-lg text-center">
                      <TrendingUp className="mx-auto text-success mb-1" size={18} />
                      <p className="text-lg font-bold text-neutral-900">{selectedProject.metrics.growth}</p>
                      <p className="text-xs text-neutral-600">Growth</p>
                    </div>
                    <div className="glass p-3 rounded-lg text-center">
                      <Clock className="mx-auto text-accent-600 mb-1" size={18} />
                      <p className="text-lg font-bold text-neutral-900">{selectedProject.metrics.timeline}</p>
                      <p className="text-xs text-neutral-600">Timeline</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-base font-bold text-primary-600 mb-2 flex items-center gap-2">
                        <span className="w-1 h-4 bg-primary-600 rounded"></span>
                        Overview
                      </h4>
                      <p className="text-sm text-neutral-700 leading-relaxed">{selectedProject.details}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-base font-bold text-primary-600 mb-2 flex items-center gap-2">
                        <span className="w-1 h-4 bg-primary-600 rounded"></span>
                        Problem
                      </h4>
                      <p className="text-sm text-neutral-700 leading-relaxed">{selectedProject.problem}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-base font-bold text-primary-600 mb-2 flex items-center gap-2">
                        <span className="w-1 h-4 bg-primary-600 rounded"></span>
                        Solution
                      </h4>
                      <p className="text-sm text-neutral-700 leading-relaxed">{selectedProject.solution}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-base font-bold text-primary-600 mb-2 flex items-center gap-2">
                        <span className="w-1 h-4 bg-primary-600 rounded"></span>
                        Technologies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tech.map((tech, index) => (
                          <span
                            key={index}
                            className={`px-3 py-1 bg-gradient-to-r ${selectedProject.gradient} text-white rounded-lg text-xs font-semibold`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-3 mt-6">
                    {selectedProject.liveUrl && (
                      <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                        <Button variant="primary" className="w-full">
                          <ExternalLink size={18} className="inline mr-2" />
                          Live Demo
                        </Button>
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                        <Button variant="secondary" className="w-full">
                          <Github size={18} className="inline mr-2" />
                          View Code
                        </Button>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default Projects
