function PolaroidFrame({ src, caption, className = "" }) {
  return (
    <div
      className={`
        relative
        bg-white
        p-3
        pb-12
        shadow-lg
        rotate-[-2deg]
        ${className}
      `}
      style={{ width: 220 }}
    >
      <div className="aspect-square bg-paper overflow-hidden">
        {src ? (
          <img src={src} alt={caption} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-paperDark text-inkMuted">
            Photo
          </div>
        )}
      </div>
      {caption && (
        <p className="absolute bottom-3 left-0 right-0 text-center text-sm text-inkMuted italic">
          {caption}
        </p>
      )}
    </div>
  );
}

export default PolaroidFrame;
