import React from 'react'
import Card from '../components/Card'
import { BookOpen, Rocket, Target, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const Journey = () => {
  const timeline = [
    {
      period: '2016–2019',
      title: 'NCE Electrical/Electronics',
      description: 'Building foundation in electrical and electronics engineering',
    },
    {
      period: '2020',
      title: 'IoT & Web Development',
      description: 'Discovered web development and IoT through Coursera, opening new possibilities',
    },
    {
      period: '2021–2024',
      title: 'Educational Technology',
      description: 'Deep dive into educational technology, combining teaching and tech',
    },
    {
      period: '2024',
      title: 'AI-Driven Project',
      description: 'Completed final year project focusing on AI-powered learning systems',
    },
    {
      period: '2024–2025',
      title: 'Teaching & Training',
      description: 'Teaching UI/UX workshops, sharing knowledge, and inspiring others',
    },
    {
      period: 'Present',
      title: 'AI & Automation Path',
      description: 'Working toward AI, automation, and robotics goals',
    },
  ]

  const learningGoals = [
    { icon: Rocket, title: 'Robotics Foundations', description: 'Math and engineering fundamentals' },
    { icon: BookOpen, title: 'ML Basics', description: 'Machine learning and neural networks' },
    { icon: Target, title: 'Smart Automation', description: 'Business workflow automation tools' },
  ]

  return (
    <section id="journey" className="section-padding bg-neutral-50 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent-100 rounded-full blur-3xl opacity-50" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-gradient">
            My Learning Journey
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-accent-600 mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            From challenges to growth, every step shapes who I am today
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-600 to-accent-600 opacity-30 rounded-full"></div>

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row gap-8 items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="flex-1"></div>
                
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="relative z-10"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-accent-600 rounded-full flex items-center justify-center text-white font-bold shadow-colored">
                    <CheckCircle size={28} />
                  </div>
                </motion.div>
                
                <div className="flex-1">
                  <Card hover={false} className="max-w-md">
                    <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full inline-block">
                      {item.period}
                    </span>
                    <h3 className="text-xl font-bold text-neutral-900 mt-3 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-neutral-600 leading-relaxed">{item.description}</p>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Current Learning Goals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20"
        >
          <h3 className="text-3xl font-heading font-bold text-center mb-12 text-gradient">
            Current Learning Goals
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {learningGoals.map((goal, index) => (
              <Card key={index} delay={index * 0.1} className="text-center group">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg mb-4"
                >
                  <goal.icon className="text-white" size={32} />
                </motion.div>
                <h4 className="text-xl font-bold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {goal.title}
                </h4>
                <p className="text-neutral-600">{goal.description}</p>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Journey
