function DecorativeTape({ className = "" }) {
  return (
    <div
      className={`
        absolute
        h-7
        w-40
        rounded-sm
        bg-[#F2E4C7]/70
        rotate-1
        backdrop-blur-sm
        ${className}
      `}
      style={{ filter: "drop-shadow(0 5px 8px rgba(0,0,0,.18))" }}
    />
  );
}

export default DecorativeTape;
