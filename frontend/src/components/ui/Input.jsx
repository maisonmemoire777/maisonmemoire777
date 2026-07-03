import React from 'react'

const Input = ({ label, className = '', ...props }) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-coffee mb-1">
          {label}
        </label>
      )}
      <input
        className="w-full px-4 py-3 rounded-lg border border-paperDark bg-paper text-ink placeholder:text-ink-muted focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-200"
        {...props}
      />
    </div>
  )
}

export default Input
