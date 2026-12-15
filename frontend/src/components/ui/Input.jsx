import React from 'react'

const Input = ({ label, className = '', ...props }) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-[#6f4e37] mb-1">
          {label}
        </label>
      )}
      <input
        className="w-full px-4 py-3 rounded-lg border border-[#E8D8C0] bg-[#FFFDF8] text-[#2d2420] placeholder:text-[#a68b6c]/60 focus:outline-none focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/20 transition-all duration-200"
        {...props}
      />
    </div>
  )
}

export default Input
