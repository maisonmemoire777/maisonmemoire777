import React from 'react'

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const base = 'px-6 py-3 rounded-full font-medium transition-all duration-300 inline-flex items-center justify-center gap-2'
  const variantClass = variant === 'primary' ? 'bg-[#5d4037] text-[#f8f3ea] hover:bg-[#6f4e37] shadow-md hover:shadow-lg' :
    variant === 'secondary' ? 'border border-[#5d4037] text-[#5d4037] hover:bg-[#5d4037] hover:text-[#f8f3ea]' :
    variant === 'ghost' ? 'text-[#5c534a] hover:text-[#5d4037]' :
    'font-["Dancing_Script"] text-[#6f4e37] hover:text-[#c5a059]'

  return (
    <button className={`${base} ${variantClass} ${className}`} {...props}>
      {children}
    </button>
  )
}

export default Button
