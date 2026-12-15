import React from 'react'

const Envelope = ({ isOpen = false, onClick, children, className = '' }) => {
  return (
    <div
      className={`relative cursor-pointer transition-transform duration-300 hover:scale-105 ${className}`}
      onClick={onClick}
    >
      <div className="bg-roseDark rounded-lg p-1 shadow-lg">
        <div className="bg-paper rounded-md p-6 min-h-48 relative overflow-hidden">
          {isOpen && children}
          {!isOpen && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="font-script text-3xl text-coffee mb-2">A letter for you</div>
                <div className="text-sm text-coffee opacity-60">Click to open</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Envelope
