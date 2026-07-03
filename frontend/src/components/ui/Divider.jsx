import React from 'react'

const Divider = ({ className = '' }) => {
  return (
    <div className={`flex items-center gap-4 my-6 ${className}`}>
      <div className="flex-1 h-px bg-chocolate/20"></div>
      <span className="text-chocolate/40 text-2xl">&#10045;</span>
      <div className="flex-1 h-px bg-chocolate/20"></div>
    </div>
  )
}

export default Divider
