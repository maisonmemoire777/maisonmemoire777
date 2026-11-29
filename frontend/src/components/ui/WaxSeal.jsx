function WaxSeal({ size = 60, className = "" }) {
  return (
    <div
      className={`
        relative
        flex items-center justify-center
        rounded-full
        bg-[#8B3A3A]
        shadow-lg
        ${className}
      `}
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-1 rounded-full border border-[#A85A5A]/40" />
      <span
        className="font-serif text-white/90 font-bold select-none"
        style={{ fontSize: size * 0.35 }}
      >
        UWM
      </span>
    </div>
  );
}

export default WaxSeal;
