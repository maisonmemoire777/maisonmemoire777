import React from 'react'

const FlowerDecoration = ({ position = 'top-right', size = 'md' }) => {
  const sizeClass = size === 'sm' ? 'w-16 h-16' : size === 'lg' ? 'w-32 h-32' : 'w-24 h-24'
  const positionClass = position === 'top-right' ? 'top-4 right-4' :
    position === 'top-left' ? 'top-4 left-4' :
    position === 'bottom-right' ? 'bottom-4 right-4' :
    'bottom-4 left-4'

  return (
    <div className={`fixed ${positionClass} ${sizeClass} pointer-events-none opacity-40`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="30" r="12" fill="#d4a5a5" opacity="0.8" />
        <circle cx="35" cy="45" r="12" fill="#d4a5a5" opacity="0.6" />
        <circle cx="65" cy="45" r="12" fill="#d4a5a5" opacity="0.6" />
        <circle cx="40" cy="60" r="12" fill="#d4a5a5" opacity="0.4" />
        <circle cx="60" cy="60" r="12" fill="#d4a5a5" opacity="0.4" />
      </svg>
    </div>
  )
}

export default FlowerDecoration
