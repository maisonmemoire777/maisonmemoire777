import React from 'react'

const Card = ({ children, variant = 'paper', className = '', ...props }) => {
  const base = 'rounded-2xl p-6 transition-all duration-300'
  const variantClass = variant === 'paper' ? 'bg-paper border border-paperDark shadow-sm' :
    variant === 'rose' ? 'bg-rose/20 border border-rose/40' :
    variant === 'gold' ? 'bg-goldLight/30 border border-gold/40' :
    'bg-paper border border-paperDark shadow-sm'

  return (
    <div className={`${base} ${variantClass} ${className}`} {...props}>
      {children}
    </div>
  )
}

export default Card
