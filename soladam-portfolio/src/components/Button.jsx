import React from 'react'
import { motion } from 'framer-motion'

const Button = ({ children, variant = 'primary', onClick, href, className = '', type = 'button' }) => {
  const baseStyles = 'px-6 py-3 rounded-xl font-semibold transition-all duration-300 inline-block text-center relative overflow-hidden group'
  
  const variants = {
    primary: 'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-colored hover:shadow-colored-lg',
    secondary: 'bg-white text-primary-600 border-2 border-primary-600 hover:bg-primary-600 hover:text-white',
    accent: 'bg-gradient-to-r from-accent-500 to-primary-500 text-white shadow-colored hover:shadow-colored-lg',
    outline: 'bg-transparent border-2 border-neutral-300 text-neutral-700 hover:border-primary-600 hover:text-primary-600'
  }

  const classes = `${baseStyles} ${variants[variant]} ${className}`

  const MotionComponent = href ? motion.a : motion.button

  return (
    <MotionComponent
      href={href}
      onClick={onClick}
      type={type}
      className={classes}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <span className="absolute inset-0 bg-gradient-to-r from-accent-600 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}
    </MotionComponent>
  )
}

export default Button
