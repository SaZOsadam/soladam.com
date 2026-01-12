import React from 'react'
import { motion } from 'framer-motion'

const Card = ({ children, className = '', hover = true, delay = 0 }) => {
  const hoverEffect = hover ? 'card-hover' : ''
  
  return (
    <motion.div
      className={`bg-white rounded-2xl shadow-soft p-8 border border-neutral-100 ${hoverEffect} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  )
}

export default Card
