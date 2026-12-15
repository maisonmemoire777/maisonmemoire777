import React from 'react'

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-paper rounded-2xl shadow-xl max-w-md w-full p-6 border border-paperDark">
        {title && (
          <h3 className="font-display text-2xl text-chocolate mb-4">{title}</h3>
        )}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-ink-muted hover:text-chocolate transition-colors"
        >
          &#10005;
        </button>
        {children}
      </div>
    </div>
  )
}

export default Modal
