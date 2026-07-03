import React from 'react'

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const base = 'px-6 py-3 rounded-full font-medium transition-all duration-300 inline-flex items-center justify-center gap-2'
  const variantClass = variant === 'primary' ? 'bg-chocolate text-paper hover:bg-coffee' :
    variant === 'secondary' ? 'border border-chocolate text-chocolate hover:bg-chocolate hover:text-paper' :
    variant === 'ghost' ? 'text-ink-muted hover:text-chocolate' :
    'font-script text-coffee hover:text-gold'

  return (
    <button className={`${base} ${variantClass} ${className}`} {...props}>
      {children}
    </button>
  )
}

export default Button
