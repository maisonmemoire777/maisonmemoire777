function Sunlight() {
  return (
    <div
      className="
        absolute
        top-0
        left-0
        h-full
        w-full
        pointer-events-none
        overflow-hidden
      "
    >
      <div
        className="
          absolute
          -top-32
          -left-24
          h-[700px]
          w-[700px]
          rounded-full
          bg-yellow-100/30
          blur-[140px]
        "
      />

      <div
        className="
          absolute
          top-0
          left-0
          h-full
          w-[450px]
          bg-gradient-to-r
          from-yellow-50/20
          to-transparent
        "
      />
    </div>
  );
}

export default Sunlight;
