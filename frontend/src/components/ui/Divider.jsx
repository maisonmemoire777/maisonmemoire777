const Divider = ({ className = '', symbol = '❦' }) => {
  return (
    <div className={`my-6 flex items-center gap-4 ${className}`}>
      <div className="h-px flex-1 bg-[#5D4037]/20" />
      <span className="text-lg text-[#5D4037]/40">{symbol}</span>
      <div className="h-px flex-1 bg-[#5D4037]/20" />
    </div>
  )
}

export default Divider
