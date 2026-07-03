import React from 'react'

const SectionTitle = ({ title, subtitle, align = 'center' }) => {
  return (
    <div className={`mb-10 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <h2 className="font-display text-4xl text-chocolate mb-2">{title}</h2>
      {subtitle && (
        <p className="font-body text-lg text-coffee italic">{subtitle}</p>
      )}
    </div>
  )
}

export default SectionTitle
