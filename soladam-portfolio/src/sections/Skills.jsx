import React from 'react'
import Card from '../components/Card'
import { motion } from 'framer-motion'
import { Code2, Wrench, Palette, Zap } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Development',
      icon: Code2,
      skills: [
        { name: 'React', level: 90 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'Node.js', level: 85 },
        { name: 'JavaScript', level: 90 },
        { name: 'HTML & CSS', level: 95 },
        { name: 'APIs', level: 85 },
        { name: 'Databases', level: 80 },
        { name: 'Payment Integration', level: 75 },
        { name: 'Authentication', level: 85 },
      ],
      gradient: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Hardware & Automation',
      icon: Wrench,
      skills: [
        { name: 'Raspberry Pi', level: 85 },
        { name: 'Debugging', level: 90 },
        { name: 'Audio/Video Routing', level: 80 },
        { name: 'I/O Sensors', level: 70 },
        { name: 'Smart Workflows', level: 75 },
        { name: 'Electronics', level: 80 },
        { name: 'System Configuration', level: 85 },
      ],
      gradient: 'from-emerald-500 to-teal-500',
      bgColor: 'bg-emerald-50',
    },
    {
      title: 'Design',
      icon: Palette,
      skills: [
        { name: 'Figma', level: 90 },
        { name: 'UI/UX', level: 85 },
        { name: 'Wireframing', level: 90 },
        { name: 'Prototyping', level: 85 },
        { name: 'Template Creation', level: 80 },
        { name: 'Content Layouts', level: 85 },
        { name: 'Digital Product Design', level: 80 },
      ],
      gradient: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-50',
    },
  ]

  return (
    <section id="skills" className="section-padding bg-neutral-50 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-100 rounded-full blur-3xl opacity-50" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-gradient">
            Technical Skills
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-accent-600 mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            A diverse toolkit spanning web development, hardware tinkering, and creative design
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} delay={index * 0.2}>
              <div className="text-center mb-6">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${category.gradient} shadow-lg mb-4`}
                >
                  <category.icon className="text-white" size={32} />
                </motion.div>
                <h3 className="text-2xl font-bold text-neutral-900">
                  {category.title}
                </h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: skillIndex * 0.05 }}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-neutral-700">{skill.name}</span>
                      <span className="text-xs text-neutral-500">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-neutral-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: skillIndex * 0.05 }}
                        className={`h-full bg-gradient-to-r ${category.gradient} rounded-full`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Skills Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 glass px-6 py-3 rounded-full shadow-soft">
            <Zap className="text-primary-600" size={20} />
            <span className="text-sm font-semibold text-neutral-700">
              Always learning and exploring new technologies
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
